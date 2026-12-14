type YouTubeEmbedProps = {
  url?: string;
  videoId?: string;
};

const extractVideoId = (url: string): string | null => {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s]+)/,
    /[?&]v=([^&\s]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
};

export function YouTubeEmbed({ url, videoId }: YouTubeEmbedProps) {
  const id = videoId ?? (url ? extractVideoId(url) : null);

  if (!id) return null;

  return (
    <span className="block my-8 w-full overflow-hidden rounded-xl shadow-sm">
      <iframe
        className="aspect-video w-full"
        src={`https://www.youtube.com/embed/${id}`}
        title="YouTube video player"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </span>
  );
}