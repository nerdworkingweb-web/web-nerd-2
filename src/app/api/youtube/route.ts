import { NextResponse } from "next/server";
import { getSiteConfig } from "@/lib/content";
import { fetchYouTubeVideos } from "@/lib/youtube";

export async function GET() {
  const site = await getSiteConfig();

  if (!site.youtubeChannelId) {
    return NextResponse.json([]);
  }

  const videos = await fetchYouTubeVideos(site.youtubeChannelId);
  return NextResponse.json(videos);
}
