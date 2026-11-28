import { ExternalLink } from "lucide-react";

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  watchUrl?: string;
}

export function YouTubeEmbed({ videoId, title, watchUrl }: YouTubeEmbedProps) {
  const embedSrc = `https://www.youtube.com/embed/${videoId}?rel=0`;
  const directUrl = watchUrl || `https://www.youtube.com/watch?v=${videoId}`;

  return (
    <div className="space-y-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#E8A0BF]/50 bg-[#111827] shadow-md">
        <iframe
          src={embedSrc}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
      <div className="flex justify-end">
        <a
          href={directUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9D4376] hover:text-[#0D7C82] transition-colors"
        >
          Watch directly on YouTube
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
