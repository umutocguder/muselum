-- ==============================================================================
-- MUSELUM - SUPABASE DATABASE SCHEMAS & RLS POLICIES
-- ==============================================================================
-- Bu SQL betiği Muselum platformunun kullanıcı profilleri, abonelikler ve
-- ödeme izleri için gerekli tüm tablo, tetikleyici (trigger) ve RLS kurallarını kurar.

-- 1. Profiller Tablosu (auth.users ile 1-e-1 ilişki)
CREATE TABLE IF NOT EXISTS public.profiller (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    ad TEXT,
    eposta TEXT,
    olusturulma_tarihi TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    guncellenme_tarihi TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Profiller için RLS Aktivasyonu
ALTER TABLE public.profiller ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Kullanıcı kendi profilini okuyabilir"
    ON public.profiller FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Kullanıcı kendi profilini güncelleyebilir"
    ON public.profiller FOR UPDATE
    USING (auth.uid() = id);

-- 2. Abonelikler Tablosu
CREATE TABLE IF NOT EXISTS public.abonelikler (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kullanici_id UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    plan TEXT NOT NULL DEFAULT 'ucretsiz' CHECK (plan IN ('ucretsiz', 'plus')),
    durum TEXT NOT NULL DEFAULT 'etkin' CHECK (durum IN ('etkin', 'iptal', 'beklemede', 'basarisiz')),
    saglayici TEXT DEFAULT 'stripe',
    saglayici_referansi TEXT,
    bitis TIMESTAMPTZ,
    olusturulma_tarihi TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    guncellenme_tarihi TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Abonelikler için RLS Aktivasyonu
ALTER TABLE public.abonelikler ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Kullanıcı kendi aboneliğini okuyabilir"
    ON public.abonelikler FOR SELECT
    USING (auth.uid() = kullanici_id);

-- 3. Ödeme Girişimleri Tablosu (Audit Log)
CREATE TABLE IF NOT EXISTS public.odeme_girisimleri (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kullanici_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    plan TEXT NOT NULL,
    tutar_kurus INTEGER NOT NULL,
    para_birimi TEXT DEFAULT 'TRY' NOT NULL,
    saglayici TEXT DEFAULT 'stripe',
    saglayici_oturumu TEXT,
    durum TEXT DEFAULT 'baslatildi' NOT NULL,
    olusturulma_tarihi TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Ödeme Girişimleri RLS Aktivasyonu
ALTER TABLE public.odeme_girisimleri ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Kullanıcı kendi ödeme girişimlerini okuyabilir"
    ON public.odeme_girisimleri FOR SELECT
    USING (auth.uid() = kullanici_id);

CREATE POLICY "Kullanıcı yeni ödeme girişimi ekleyebilir"
    ON public.odeme_girisimleri FOR INSERT
    WITH CHECK (auth.uid() = kullanici_id);

-- 4. Otomatik Kullanıcı Profili ve Ücretsiz Abonelik Tetikleyicisi (Trigger)
CREATE OR REPLACE FUNCTION public.auth_kullanici_olusunca()
RETURNS TRIGGER AS $$
BEGIN
    -- Profil Oluştur
    INSERT INTO public.profiller (id, ad, eposta)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'ad', split_part(NEW.email, '@', 1)),
        NEW.email
    );

    -- Ücretsiz Abonelik Başlat
    INSERT INTO public.abonelikler (kullanici_id, plan, durum)
    VALUES (NEW.id, 'ucretsiz', 'etkin');

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger Bağlantısı
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.auth_kullanici_olusunca();
