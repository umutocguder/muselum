export type Rol = "user" | "assistant";

export type EkTuru = "belge" | "gorsel" | "ses";

export type Ek = {
  id: string;
  ad: string;
  tur: EkTuru;
  mimeTuru: string;
  boyut: number;
  /** Metni istemcide çıkarılabilen biçimler (udf, docx, txt) için. */
  metin?: string;
  /** Modele doğrudan iletilen biçimler (pdf, görsel, ses) için base64. */
  veri?: string;
};

export type Mesaj = {
  id: string;
  rol: Rol;
  icerik: string;
  ekler?: Ek[];
};

export type Sohbet = {
  id: string;
  baslik: string;
  mesajlar: Mesaj[];
  guncellenme: number;
};

export type TemaTercihi = "sistem" | "acik" | "koyu";

export type Ayarlar = {
  model: string;
  tema: TemaTercihi;
  ekYonerge: string;
  enterIleGonder: boolean;
};

export type Plan = "ucretsiz" | "plus";

export type Kullanici = {
  ad: string;
  eposta: string;
  plan: Plan;
};

export const VARSAYILAN_AYARLAR: Ayarlar = {
  model: "",
  tema: "sistem",
  ekYonerge: "",
  enterIleGonder: true,
};

export const AZAMI_DOSYA_BOYUTU = 15 * 1024 * 1024;
