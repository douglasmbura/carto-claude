'use client';

import { useEffect, useRef, useState } from 'react';

interface PlayerProps {
  streamUrl: string;
  channelName: string;
}

export default function Player({ streamUrl, channelName }: PlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: any;

    async function setup() {
      // Native HLS (Safari, iOS) — no library needed.
      if (video!.canPlayType('application/vnd.apple.mpegurl')) {
        video!.src = streamUrl;
        return;
      }

      const Hls = (await import('hls.js')).default;
      if (Hls.isSupported()) {
        hls = new Hls();
        hls.loadSource(streamUrl);
        hls.attachMedia(video!);
        hls.on(Hls.Events.ERROR, (_: unknown, data: { fatal: boolean }) => {
          if (data.fatal) setError('This transmission is currently off the air.');
        });
      } else {
        setError('Your browser cannot play this stream format.');
      }
    }

    setup();
    return () => hls?.destroy();
  }, [streamUrl]);

  return (
    <div className="overflow-hidden rounded-md border border-chart-line bg-black">
      {error ? (
        <div className="flex aspect-video items-center justify-center px-6 text-center">
          <p className="font-mono text-sm text-fog-dim">{error}</p>
        </div>
      ) : (
        <video
          ref={videoRef}
          controls
          autoPlay
          playsInline
          className="aspect-video w-full"
          aria-label={`Live stream: ${channelName}`}
        />
      )}
    </div>
  );
}
