import { redirect } from "next/navigation";
import { signOutAction } from "@/app/actions/auth";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return (
    <main className="min-h-screen bg-[#09090f] px-4 py-12 text-white">
      <section className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-[#11121c] p-8">
        <a href="/" className="text-sm text-violet-300">← Zurück zu VOXORA</a>
        <h1 className="mt-8 text-2xl font-semibold">Dein Konto</h1>
        <p className="mt-2 text-sm text-slate-400">Angemeldet als</p>
        <p className="mt-1 break-all text-base">{user.email}</p>
        <form action={signOutAction}><button className="mt-8 rounded-xl border border-white/15 px-5 py-3 text-sm hover:bg-white/5">Abmelden</button></form>
      </section>
    </main>
  );
}
