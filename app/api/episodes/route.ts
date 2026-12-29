import { NextResponse } from "next/server";
import { getEpisodes } from "@/lib/youtube";

export const revalidate = 3600;

export async function GET() {
  const episodes = await getEpisodes(15);
  return NextResponse.json({ episodes });
}
