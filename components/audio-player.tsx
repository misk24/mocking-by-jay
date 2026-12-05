"use client";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { Pause, Play, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface AudioPlayerProps {
  trackName: string;
  artistName: string;
  audioUrl: string;
  className?: string;
}

// The player that is currently playing, so starting another one pauses it.
let activeAudio: HTMLAudioElement | null = null;

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60);
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
}

export function AudioPlayer({
  trackName,
  artistName,
  audioUrl,
  className,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      // play() rejects if the browser blocks it; the audio's own events keep the UI state correct.
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }

  function seek([time]: number[]) {
    setCurrentTime(time);
    if (audioRef.current) audioRef.current.currentTime = time;
  }

  return (
    <div
      className={cn(
        "space-y-3 rounded-lg border border-border bg-card/50 p-4",
        className,
      )}
    >
      <audio
        ref={audioRef}
        src={audioUrl}
        preload="metadata"
        onPlay={(e) => {
          if (activeAudio && activeAudio !== e.currentTarget) {
            activeAudio.pause();
          }
          activeAudio = e.currentTarget;
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
      />

      <div className="space-y-1">
        <h4 className="text-sm font-semibold tracking-wider text-foreground">
          {trackName}
        </h4>
        <p className="text-xs text-muted-foreground">{artistName}</p>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={togglePlay}
          disabled={hasError}
          aria-label={`${isPlaying ? "Pause" : "Play"} ${trackName}`}
          className="h-10 w-10 shrink-0 cursor-pointer rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5" />
          ) : (
            <Play className="ml-0.5 h-5 w-5" />
          )}
        </Button>

        <div className="flex-1 space-y-1">
          <Slider
            aria-label={`Seek ${trackName}`}
            value={[currentTime]}
            max={duration || 100}
            step={0.1}
            disabled={!duration}
            onValueChange={seek}
            className="cursor-pointer"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Phones have hardware volume keys, so the slider only shows from sm up. */}
        <div className="hidden w-24 items-center gap-2 sm:flex">
          <Volume2 className="h-4 w-4 text-muted-foreground" />
          <Slider
            aria-label="Volume"
            value={[volume * 100]}
            max={100}
            step={1}
            onValueChange={([value]) => setVolume(value / 100)}
            className="cursor-pointer"
          />
        </div>
      </div>

      {hasError && (
        <p role="alert" className="text-xs text-destructive">
          This track could not be loaded.
        </p>
      )}
    </div>
  );
}
