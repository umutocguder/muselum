"use client";

import { useCallback, useEffect, useState } from "react";
import type { Kullanici, Plan } from "@/lib/types";
import { tarayiciIstemcisi } from "@/lib/supabase/tarayici";

export function useOturum() {
  const [kullanici, setKullanici] = useState<Kullanici | null>(null);
  const [yukleniyor, setYukleniyor] = useState(true);

  const yukle = useCallback(async () => {
    const supabase = tarayiciIstemcisi();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setKullanici(null);
      setYukleniyor(false);
      return;
    }

    const [{ data: profil }, { data: abonelik }] = await Promise.all([
      supabase.from("profiller").select("ad, eposta").eq("id", user.id).maybeSingle(),
      supabase
        .from("abonelikler")
        .select("plan, durum")
        .eq("kullanici_id", user.id)
        .maybeSingle(),
    ]);

    const plan: Plan =
      abonelik?.plan === "plus" && abonelik?.durum === "etkin" ? "plus" : "ucretsiz";

    setKullanici({
      ad: profil?.ad ?? user.email?.split("@")[0] ?? "",
      eposta: profil?.eposta ?? user.email ?? "",
      plan,
    });
    setYukleniyor(false);
  }, []);

  useEffect(() => {
    yukle();
    const supabase = tarayiciIstemcisi();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => yukle());
    return () => subscription.unsubscribe();
  }, [yukle]);

  const cikisYap = useCallback(async () => {
    await tarayiciIstemcisi().auth.signOut();
    setKullanici(null);
  }, []);

  return { kullanici, yukleniyor, yenile: yukle, cikisYap };
}
