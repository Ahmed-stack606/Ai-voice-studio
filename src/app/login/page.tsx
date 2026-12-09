import { signInAction, signUpAction } from "@/app/actions/auth";

type Props = { searchParams: Promise<{ error?: string; message?: string; next?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const params = await searchParams;
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#09090f] px-4 py-10 text-white">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-[#11121c] p-7 shadow-2xl">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 text-xl">〰</div>
          <div><div className="font-bold tracking-[.15em]">VOXORA <span className="text-violet-300">AI</span></div><div className="text-[10px] tracking-[.2em] text-slate-400">VOICE INTELLIGENCE</div></div>
        </div>
        <h1 className="text-2xl font-semibold">Willkommen bei VOXORA</h1>
        <p className="mt-2 text-sm text-slate-400">Melde dich an oder erstelle dein kostenloses Konto.</p>
        {params.error && <p role="alert" className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/10 p-3 text-sm text-amber-200">{params.error}</p>}
        {params.message && <p role="status" className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-sm text-emerald-200">{params.message}</p>}
        <form action={signInAction} className="mt-6 space-y-3">
          <input type="hidden" name="next" value={params.next || "/"} />
          <label className="block text-xs text-slate-300">E-Mail-Adresse<input name="email" type="email" autoComplete="email" required className="mt-2 w-full rounded-xl border border-white/10 bg-[#090a12] px-4 py-3 text-sm outline-none focus:border-violet-400" placeholder="name@beispiel.de" /></label>
          <label className="block text-xs text-slate-300">Passwort<input name="password" type="password" autoComplete="current-password" required className="mt-2 w-full rounded-xl border border-white/10 bg-[#090a12] px-4 py-3 text-sm outline-none focus:border-violet-400" placeholder="Mindestens 8 Zeichen" /></label>
          <button className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 py-3 text-sm font-semibold hover:brightness-110">Anmelden</button>
        </form>
        <div className="my-6 flex items-center gap-3 text-[10px] uppercase tracking-widest text-slate-500"><span className="h-px flex-1 bg-white/10"/>Neues Konto<span className="h-px flex-1 bg-white/10"/></div>
        <form action={signUpAction} className="space-y-3">
          <input name="email" type="email" autoComplete="email" required className="w-full rounded-xl border border-white/10 bg-[#090a12] px-4 py-3 text-sm outline-none focus:border-violet-400" placeholder="Deine E-Mail-Adresse" />
          <input name="password" type="password" autoComplete="new-password" minLength={8} required className="w-full rounded-xl border border-white/10 bg-[#090a12] px-4 py-3 text-sm outline-none focus:border-violet-400" placeholder="Passwort (mind. 8 Zeichen)" />
          <button className="w-full rounded-xl border border-violet-400/30 py-3 text-sm font-semibold text-violet-200 hover:bg-violet-500/10">Konto erstellen</button>
        </form>
        <p className="mt-6 text-center text-[11px] leading-5 text-slate-500">Mit der Registrierung wird ein persönliches Konto erstellt. Deine Sprachprojekte werden erst gespeichert, wenn die Datenbank eingerichtet ist.</p>
      </section>
    </main>
  );
}
