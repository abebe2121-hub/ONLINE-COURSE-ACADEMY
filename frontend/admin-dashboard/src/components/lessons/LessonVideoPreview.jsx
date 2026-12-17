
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

function LessonVideoPreview({
  videoUrl,
  title = 'Lesson video',
}) {
  if (!videoUrl) {
    return (
      <div className="lesson-video-empty">
        No video uploaded
      </div>
    );
  }

  const youtubeId = getYouTubeVideoId(videoUrl);

  if (youtubeId) {
    return (
      <div className="lesson-video-preview">
        <iframe
          className="lesson-video-player"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
        <p className="text-xs text-gray-500">YouTube video</p>
      </div>
    );
  }

  return (
    <div className="lesson-video-preview">
      <video
        controls
        preload="metadata"
        src={videoUrl}
        title={title}
        className="lesson-video-player"
      >
        Your browser does not support video playback.
      </video>
    </div>
  );
}

export default LessonVideoPreview;
