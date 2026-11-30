
"use client";

import { useEffect, useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const startMusic = async () => {
      try {
        await audio.play();
        setHasError(false);
      } catch (error) {
        console.error("Music playback failed:", error);
        setIsPlaying(false);
      }
    };

    const pauseMusic = () => {
      audio.pause();
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    const handleError = () => {
      setHasError(true);
      setIsPlaying(false);
      console.error(
        "Audio file could not be loaded."
      );
    };

    window.addEventListener("bia-start-music", startMusic);
    window.addEventListener("bia-pause-music", pauseMusic);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("error", handleError);

    return () => {
      window.removeEventListener("bia-start-music", startMusic);
      window.removeEventListener("bia-pause-music", pauseMusic);

      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("error", handleError);
    };
  }, []);

  async function toggleMusic() {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setHasError(false);
      } catch (error) {
        console.error("Unable to play music:", error);
        setIsPlaying(false);
      }
    } else {
      audio.pause();
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/Bruno_Mars_-_Versace_on_the_Floor_AMiT_(mp3.pm).mp3"
        loop
        preload="none"
      />

      <button
        type="button"
        className={`music-player ${isPlaying ? "playing" : ""}`}
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        aria-pressed={isPlaying}
      >
        <span className="music-disc">
          {isPlaying ? "♫" : "♪"}
        </span>

        <span className="music-details">
          <strong>Versace on the Floor</strong>
          <small>
            {hasError
              ? "Music unavailable"
              : isPlaying
              ? "Now playing"
              : "Click to play"}
          </small>
        </span>

        <span className="music-bars" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
    </>
  );
}
