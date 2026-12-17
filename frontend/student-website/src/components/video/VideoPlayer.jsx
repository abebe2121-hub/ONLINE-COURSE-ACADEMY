
function getYouTubeVideoId(url) {
  if (!url || typeof url !== 'string') return null;

  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.toLowerCase();

    let videoId = null;

    if (hostname === 'youtu.be') {
      videoId = parsedUrl.pathname.split('/').filter(Boolean)[0];
    } else if (
      [
        'youtube.com',
        'www.youtube.com',
        'm.youtube.com',
        'music.youtube.com',
        'youtube-nocookie.com',
        'www.youtube-nocookie.com',
      ].includes(hostname)
    ) {
      if (parsedUrl.pathname === '/watch') {
        videoId = parsedUrl.searchParams.get('v');
      } else {
        const parts = parsedUrl.pathname.split('/').filter(Boolean);

        if (['embed', 'shorts', 'live', 'v'].includes(parts[0])) {
          videoId = parts[1];
        }
      }
    }

    return videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId)
      ? videoId
      : null;
  } catch {
    return null;
  }
}

function VideoPlayer({
  videoUrl,
  title = 'Lesson video',
  onTimeUpdate,
  onPause,
  onEnded,
}) {
  if (!videoUrl) {
    return (
      <div className="flex aspect-video items-center justify-center bg-gray-950 text-white">
        Video is not available for this lesson.
      </div>
    );
  }

  const youtubeId = getYouTubeVideoId(videoUrl);

  if (youtubeId) {
    return (
      <iframe
        key={youtubeId}
        className="aspect-video w-full"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  return (
    <video
      key={videoUrl}
      controls
      controlsList="nodownload"
      preload="metadata"
      className="aspect-video w-full"
      src={videoUrl}
      onTimeUpdate={onTimeUpdate}
      onPause={onPause}
      onEnded={onEnded}
    >
      Your browser does not support video playback.
    </video>
  );
}

export default VideoPlayer;
