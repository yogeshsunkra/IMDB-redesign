import React, { useEffect, useState } from 'react';

const VideoPlayer = ({ videos = [], src, poster, title = 'Video' }) => {
  const sources = Array.isArray(videos) ? videos.filter((video) => video?.video || video?.src) : [];
  const playableSources = src ? [{ video: src, thumbnail: poster, title }] : sources;
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
  }, [src, videos]);

  if (!playableSources.length) {
    return (
      <div className="flex min-h-52 w-full items-center justify-center rounded-lg bg-black p-6 text-center text-dark-2">
        No video available
      </div>
    );
  }

  const selectedVideo = playableSources[selectedIndex];
  const videoUrl = selectedVideo.video || selectedVideo.src;
  const thumbnail = selectedVideo.thumbnail || selectedVideo.poster;

  return (
    <div className="flex w-full flex-col gap-3">
      <video
        key={videoUrl}
        className="aspect-video w-full rounded-lg bg-black object-contain"
        controls
        playsInline
        preload="metadata"
        poster={thumbnail}
        aria-label={selectedVideo.title || title}
      >
        <source src={videoUrl} />
        Your browser does not support video playback.
      </video>

      {playableSources.length > 1 && (
        <div className="flex gap-2 overflow-x-auto" aria-label={`${title} playlist`}>
          {playableSources.map((video, index) => (
            <button
              key={video.id || video.video || video.src || index}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`min-w-36 overflow-hidden rounded border text-left ${index === selectedIndex ? 'border-n-1' : 'border-dark-2/50'}`}
              aria-pressed={index === selectedIndex}
            >
              {video.thumbnail || video.poster ? (
                <img className="aspect-video w-full object-cover" src={video.thumbnail || video.poster} alt="" loading="lazy" />
              ) : (
                <span className="flex aspect-video items-center justify-center bg-dark-5 text-dark-2">Play</span>
              )}
              <span className="block truncate px-2 py-1 p3">{video.title || `Video ${index + 1}`}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;