import { NextRequest, NextResponse } from "next/server";
import { isVoiceId } from "@/lib/tts";
import { createClient as createSupabaseClient } from "@/lib/supabase/server";
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
 try {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
   const supabase = await createSupabaseClient();
   const { data: { user } } = await supabase.auth.getUser();
   if (!user) return NextResponse.json({ error: "Bitte melde dich an, um Audio zu generieren." }, { status: 401 });
  }
  const body = await req.json();
  const text = typeof body.text === "string" ? body.text.trim() : "";
  const voice = typeof body.voice === "string" ? body.voice : "alloy";
  if (!text) return NextResponse.json({error:"Bitte gib zuerst einen Text ein."},{status:400});
  if (text.length > 4000) return NextResponse.json({error:"Maximal 4.000 Zeichen pro Generierung."},{status:400});
  if (!isVoiceId(voice)) return NextResponse.json({error:"Ungültige Stimme."},{status:400});
  const key = process.env.OPENAI_API_KEY;
  if (!key) return NextResponse.json({error:"Demo-Modus: Für echte Sprachgenerierung fehlt OPENAI_API_KEY. Hinterlege den Schlüssel serverseitig in den Projekt-Secrets."},{status:503});
  const response = await fetch("https://api.openai.com/v1/audio/speech",{method:"POST",headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({model:process.env.OPENAI_TTS_MODEL || "gpt-4o-mini-tts",voice,input:text,response_format:"mp3"})});
  if (!response.ok) { const detail=await response.text(); return NextResponse.json({error:`Sprachdienst meldet einen Fehler (${response.status}). ${detail.slice(0,300)}`},{status:502}); }
  const audio = await response.arrayBuffer();
  return new NextResponse(audio,{headers:{"Content-Type":"audio/mpeg","Content-Disposition":"attachment; filename=voxora-audio.mp3","Cache-Control":"no-store"}});
 } catch { return NextResponse.json({error:"Anfrage konnte nicht verarbeitet werden."},{status:400}); }
}
