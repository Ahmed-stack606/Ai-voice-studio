"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function safeNextPath(value: FormDataEntryValue | null) {
  const path = typeof value === "string" ? value : "/";
  return path.startsWith("/") && !path.startsWith("//") ? path : "/";
}

export async function signInAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = safeNextPath(formData.get("next"));
  if (!email || !password) redirect("/login?error=" + encodeURIComponent("Bitte E-Mail und Passwort eingeben."));

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/login?error=" + encodeURIComponent("Anmeldung fehlgeschlagen. Bitte Zugangsdaten prüfen."));
  redirect(next);
}

export async function signUpAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || password.length < 8) {
    redirect("/login?error=" + encodeURIComponent("Bitte eine gültige E-Mail und ein Passwort mit mindestens 8 Zeichen eingeben."));
  }

  const supabase = await createClient();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: siteUrl + "/auth/callback?next=/" },
  });
  if (error) redirect("/login?error=" + encodeURIComponent("Registrierung fehlgeschlagen. Bitte später erneut versuchen."));
  if (!data.session) {
    redirect("/login?message=" + encodeURIComponent("Konto erstellt. Bitte bestätige deine E-Mail-Adresse über den zugesandten Link."));
  }
  redirect("/");
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login?message=" + encodeURIComponent("Du wurdest abgemeldet."));
}
