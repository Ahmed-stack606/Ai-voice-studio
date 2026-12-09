import { NextResponse } from "next/server";
export async function GET(){return NextResponse.json({status:"ok",app:"VOXORA AI",speechProviderConfigured:Boolean(process.env.OPENAI_API_KEY),mode:process.env.OPENAI_API_KEY?"provider-configured":"demo"});}
