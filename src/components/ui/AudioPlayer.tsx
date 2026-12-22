"use client";

import { useLocale } from "next-intl";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LuPause, LuPlay } from "react-icons/lu";
import { localizeDigits } from "@/lib/numerals";

type Props = {
  /** Leave out to show the player switched off, while the file is missing. */
  src?: string;
  /** Name of the recording, for screen readers. */
  title: string;
  labels: { play: string; pause: string; seek: string; error: string };
};

function formatTime(seconds: number): string {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export function AudioPlayer({ src, title, labels }: Props) {
  const locale = useLocale();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Next.js hides a page when the visitor leaves it, instead of removing it.
  // Without this the recording would play on with no way to stop it.
  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) return audio.pause();

    // Only one abhang plays at a time.
    document.querySelectorAll("audio").forEach((other) => other.pause());
    setFailed(false);
    try {
      await audio.play();
    } catch (error) {
      // Pausing while the file still loads also lands here. That is no error.
      if ((error as DOMException).name !== "AbortError") setFailed(true);
    }
  }

  return (
    <div className="mt-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={!src}
          onClick={toggle}
          aria-label={`${playing ? labels.pause : labels.play}: ${title}`}
          className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-md bg-gold px-4 font-semibold text-ink transition-colors not-disabled:hover:bg-saffron disabled:cursor-default"
        >
          {playing ? (
            <LuPause aria-hidden className="size-4 fill-current" />
          ) : (
            <LuPlay aria-hidden className="size-4 fill-current" />
          )}
          {playing ? labels.pause : labels.play}
        </button>
        <input
          type="range"
          min={0}
          max={duration || 1}
          step="any"
          value={time}
          disabled={duration === 0}
          aria-label={`${labels.seek}: ${title}`}
          aria-valuetext={`${formatTime(time)} / ${formatTime(duration)}`}
          onChange={(event) => {
            const position = Number(event.target.value);
            if (audioRef.current) audioRef.current.currentTime = position;
            setTime(position);
          }}
          className="audio-range"
          style={
            {
              "--played": `${(time / (duration || 1)) * 100}%`,
            } as CSSProperties
          }
        />
        <span className="text-sm tabular-nums">
          {localizeDigits(formatTime(time || duration), locale)}
        </span>
      </div>
      <p role="status" className="text-sm text-crimson">
        {failed && labels.error}
      </p>
      {src && (
        <audio
          ref={audioRef}
          src={src}
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setTime(0)}
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          onDurationChange={(event) => {
            const { duration } = event.currentTarget;
            setDuration(Number.isFinite(duration) ? duration : 0);
          }}
        />
      )}
    </div>
  );
}
