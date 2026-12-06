
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const videos = [
  "https://res.cloudinary.com/zkchihwu/video/upload/v1796018371/Video_Project.mp4",
  "https://res.cloudinary.com/zkchihwu/video/upload/v1796018378/Img_2711.mp4",
  "https://res.cloudinary.com/zkchihwu/video/upload/v1796018379/Img_2715.mp4",
  "https://res.cloudinary.com/zkchihwu/video/upload/v1796018389/Img_2567.mp4",
];

export default function RandomMoments() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isChanging, setIsChanging] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isVideoLoading, setIsVideoLoading] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const backgroundRef = useRef<HTMLVideoElement>(null);

  const firstTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const secondTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const nextVideo = useCallback(() => {
    if (isChanging || hasError) return;

    setIsChanging(true);

    firstTimer.current = setTimeout(() => {
      setCurrentVideo((previous) => (previous + 1) % videos.length);
      setHasError(false);
      setIsVideoLoading(true);

      secondTimer.current = setTimeout(() => {
        setIsChanging(false);
      }, 100);
    }, 450);
  }, [isChanging, hasError]);

  useEffect(() => {
    const video = videoRef.current;
    const background = backgroundRef.current;

    if (!video || !background) return;

    if (isPaused) {
      video.pause();
      background.pause();
      return;
    }

    const playVideos = async () => {
      try {
        await Promise.all([
          video.play(),
          background.play(),
        ]);
      } catch {
        console.warn(
          "Video menunggu browser mengizinkan autoplay."
        );
      }
    };

    playVideos();

    return () => {
      video.pause();
      background.pause();
    };
  }, [currentVideo, isPaused]);

  useEffect(() => {
    return () => {
      if (firstTimer.current) clearTimeout(firstTimer.current);
      if (secondTimer.current) clearTimeout(secondTimer.current);
    };
  }, []);

  function handleVideoError() {
    setHasError(true);
    setIsChanging(false);
    setIsVideoLoading(false);
    console.error(
      "Video gagal dimuat:",
      videos[currentVideo]
    );
  }

  return (
    <section className="random-section section-space">
      <div className="section-heading">
        <p className="eyebrow">
          A COLLECTION OF LITTLE MOMENTS
        </p>

        <h2>
          Random little <em>memories.</em>
        </h2>

        <p className="section-description">
          Little moments, endless memories. Some things are too beautiful
          to forget.
        </p>
      </div>

      <div
        className={`random-video-frame ${
          isChanging ? "is-changing" : ""
        }`}
      >
        <video
          ref={backgroundRef}
          className="random-video-background"
          src={videos[currentVideo]}
          width={1280}
          height={720}
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onError={handleVideoError}
        />

        <video
          ref={videoRef}
          key={videos[currentVideo]}
          className="random-video-main"
          src={videos[currentVideo]}
          width={1280}
          height={720}
          muted
          autoPlay
          playsInline
          preload="auto"
          onEnded={nextVideo}
          onLoadedData={() => setIsVideoLoading(false)}
          onError={handleVideoError}
        />

        <div className="random-video-overlay" />

        {isVideoLoading && !hasError ? (
          <div className="random-video-error" role="status">
            <span>♡</span>
            <p>Loading memories...</p>
          </div>
        ) : hasError ? (
          <div className="random-video-error">
            <span>♡</span>
            <p>Something went wrong.</p>
            <small>Please check your video files.</small>
          </div>
        ) : (
          <>
            <button
              type="button"
              className="random-video-toggle"
              onClick={() => setIsPaused((previous) => !previous)}
              aria-pressed={isPaused}
              aria-label={isPaused ? "Play memories" : "Pause memories"}
            >
              {isPaused ? "Play" : "Pause"}
            </button>
            <div className="random-video-counter">
              {String(currentVideo + 1).padStart(2, "0")} /{" "}
              {String(videos.length).padStart(2, "0")}
            </div>
          </>
        )}
      </div>

      <p className="random-footer">
        EVERY LITTLE MOMENT MATTERS ♡
      </p>
    </section>
  );
}
