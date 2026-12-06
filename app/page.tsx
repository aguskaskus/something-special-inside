
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MusicPlayer from "@/components/MusicPlayer";
import RandomMoments from "@/components/RandomMoments";

const memories = [
  {
    number: "01",
    caption: "A little moment to remember",
    date: "A BEAUTIFUL DAY",
    image:
      "https://drive.google.com/thumbnail?id=1mGQv78FoYqFxGDXkA5LS3IzCedNygTJO&sz=w1200",
  },
  {
    number: "02",
    caption: "Your smile, my favorite view",
    date: "ONE OF MY FAVORITES",
    image:
      "https://drive.google.com/thumbnail?id=12rDFwNYCZ4SMj3wTLGKUVLN3QjBxZCrR&sz=w1200",
  },
  {
    number: "03",
    caption: "Just being you",
    date: "A RANDOM MEMORY",
    image:
      "https://drive.google.com/thumbnail?id=1fGxeytJ2zCAdTf7ns7spDl9a8lTBWlwJ&sz=w1200",
  },
  {
    number: "04",
    caption: "Moments that feel like home",
    date: "ALWAYS REMEMBER",
    image:
      "https://drive.google.com/thumbnail?id=1pRIbQ-qvxyq32M6poS91_4kyqKlRjw7-&sz=w1200",
  },
];

const reasons = [
  "Your smile can make an ordinary day feel special.",
  "The way you laugh without holding back.",
  "You make little moments worth remembering.",
  "Your kindness, even in the smallest things.",
  "The way you care about the people around you.",
  "Your unique way of seeing the world.",
  "You make being yourself look beautiful.",
  "The stories you tell and the way you tell them.",
  "Your laugh is one of my favorite sounds.",
  "You keep going, even when things get difficult.",
  "The little things you notice.",
  "Your presence makes moments feel warmer.",
  "The way you get excited about something you love.",
  "Your honesty and your heart.",
  "You are beautiful without even trying.",
  "The comfort of simply being around you.",
  "Your random little habits.",
  "The way you make memories feel meaningful.",
  "Your strength, even when you don't see it.",
  "You bring happiness in your own way.",
  "There is no one quite like you.",
  "Simply because you're Bia.",
];

export default function Home() {
  const pageRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [showSecretIntro, setShowSecretIntro] = useState(true);
  const [openedReasons, setOpenedReasons] = useState<number[]>([]);
  const [letterOpen, setLetterOpen] = useState(false);
  const [secretOpen, setSecretOpen] = useState(false);
  const [loadedMemoryImages, setLoadedMemoryImages] = useState<string[]>([]);
  const [failedMemoryImages, setFailedMemoryImages] = useState<string[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowSecretIntro(false);
    }, shouldReduceMotion ? 300 : 4500);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (showSecretIntro) return;

    const page = pageRef.current;

    if (
      !page ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.from(".hero-content", {
        y: 28,
        duration: 0.9,
        ease: "power2.out",
      });

      gsap.utils
        .toArray<HTMLElement>(
          ".section-heading h2, .welcome h2, .ending-content h2"
        )
        .forEach((heading) => {
          gsap.from(heading, {
            y: 22,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 88%",
              once: true,
            },
          });
        });
    }, page);

    return () => context.revert();
  }, [showSecretIntro]);

  function toggleReason(number: number) {
    setOpenedReasons((previous) =>
      previous.includes(number)
        ? previous.filter((item) => item !== number)
        : [...previous, number]
    );
  }

  function openGift() {
    window.dispatchEvent(new Event("bia-start-music"));
  }

  if (showSecretIntro) {
    return (
      <main
        style={{
          minHeight: "100svh",
          background: "#f4efe6",
          color: "#493a32",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          fontFamily: "Arial, sans-serif",
          textAlign: "center",
          animation: "introFadeIn 0.8s ease both",
        }}
      >
        <style>{`
          @keyframes introFadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes introPulse {
            0%, 100% {
              opacity: 0.35;
            }
            50% {
              opacity: 1;
            }
          }
        `}</style>

        <div style={{ maxWidth: "320px" }}>
          <h1
            style={{
              fontFamily: "Georgia, serif",
              fontSize: "30px",
              fontWeight: "normal",
              letterSpacing: "-0.04em",
              margin: "0 0 16px",
            }}
          >
            Tunggu bentar.
          </h1>

          <p
            style={{
              fontSize: "12px",
              lineHeight: "1.8",
              color: "#685c54",
              margin: 0,
            }}
          >
            Ada sesuatu yg spesial...
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "7px",
              marginTop: "34px",
            }}
          >
            {[0, 1, 2].map((item) => (
              <span
                key={item}
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  background: "#a36d70",
                  animation: "introPulse 1.2s ease-in-out infinite",
                  animationDelay: `${item * 0.2}s`,
                }}
              />
            ))}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main ref={pageRef}>
      <section className="hero" id="home">
        <nav className="navbar">
          <span className="nav-note">A LITTLE SOMETHING FOR YOU</span>
        </nav>

        <div className="hero-content">
          <p className="eyebrow">A SPECIAL DAY · A SPECIAL PERSON</p>

          <h1>
            Someone special
            <br />
            turns <em>twenty two.</em>
          </h1>

          <p className="hero-description">
            A little collection of memories, feelings, and everything
            beautiful about you.
          </p>

         <a
             href="#welcome"
            className="primary-button"
            onClick={openGift}
            aria-label="Open your gift and continue to the welcome message"
            >
            Open Your Gift
            </a>
        </div>

        <div className="hero-number">22</div>

        <div className="hero-bottom">
          <span>MADE WITH LOVE</span>
          <span>FOR BIA, ALWAYS ♡</span>
        </div>
      </section>

      <section className="welcome section-space" id="welcome">
        <p className="eyebrow">THE BEGINNING</p>

        <h2>Today is all about you, Bia.</h2>

        <p className="section-description">
          Before you explore everything inside, just know that this little
          corner of the internet was made especially for you.
        </p>

        <span className="welcome-heart">♡</span>

        <a href="#memories" className="text-link">
          SEE THE MEMORIES
        </a>
      </section>

      <section className="memory-section section-space" id="memories">
        <div className="section-heading">
          <p className="eyebrow">THE MEMORY ARCHIVE</p>

          <h2>
            Little pieces of <em>you.</em>
          </h2>

          <p className="section-description">
            Some moments deserve to be kept a little longer. Here are a few
            of them.
          </p>
        </div>

        <div className="memory-grid">
          {memories.map((memory, index) => (
            <article
              className={`memory-card memory-card-${index + 1}`}
              key={memory.number}
            >
              <div
                className={`photo-placeholder ${
                  loadedMemoryImages.includes(memory.number)
                    ? "is-loaded"
                    : ""
                }`}
              >
                {!failedMemoryImages.includes(memory.number) ? (
                  <>
                    {!loadedMemoryImages.includes(memory.number) && (
                      <span className="photo-status">Loading photo</span>
                    )}
                    <Image
                      src={memory.image}
                      alt={memory.caption}
                      width={1200}
                      height={900}
                      loading="lazy"
                      onLoad={() =>
                        setLoadedMemoryImages((previous) =>
                          previous.includes(memory.number)
                            ? previous
                            : [...previous, memory.number]
                        )
                      }
                      onError={() =>
                        setFailedMemoryImages((previous) =>
                          previous.includes(memory.number)
                            ? previous
                            : [...previous, memory.number]
                        )
                      }
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </>
                ) : (
                  <span className="photo-status">Photo unavailable</span>
                )}

                <small>{memory.number}</small>
              </div>

              <div className="memory-caption">
                <p>{memory.caption}</p>
                <span>{memory.date}</span>
              </div>
            </article>
          ))}
        </div>

        <p className="memory-footer">MORE MEMORIES, MORE STORIES ♡</p>
        <RandomMoments />
      </section>

      <section className="reasons-section section-space" id="reasons">
        <div className="section-heading">
          <p className="eyebrow">A LITTLE CONFESSION</p>

          <h2>
            22 things I love <em>about you.</em>
          </h2>

          <p className="section-description">
            Twenty-two little reasons. Open each card and discover what&apos;s
            written inside.
          </p>
        </div>

        <div className="reasons-progress">
          <span>REASONS DISCOVERED</span>

          <strong>
            {openedReasons.length.toString().padStart(2, "0")} / 22
          </strong>
        </div>

        <div className="reasons-grid" id="reasons-grid">
          {reasons.map((reason, index) => {
            const number = index + 1;
            const isOpen = openedReasons.includes(number);

            return (
              <motion.button
                type="button"
                key={number}
                className={`reason-card ${isOpen ? "is-open" : ""}`}
                onClick={() => toggleReason(number)}
                aria-expanded={isOpen}
                aria-label={`Reason ${number}: ${isOpen ? "close" : "reveal"}`}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
              >
                <span className="reason-number">
                  {String(number).padStart(2, "0")}
                </span>

                <span className="reason-content">
                  {isOpen ? reason : "Tap to reveal ♡"}
                </span>

                <span className="reason-heart">
                  {isOpen ? "♥" : "♡"}
                </span>
              </motion.button>
            );
          })}
        </div>
      </section>

      <section className="letter-section section-space" id="letter">
        <div className="section-heading">
          <p className="eyebrow">WORDS FROM THE HEART</p>

          <h2>
            A letter <em>for you.</em>
          </h2>

          <p className="section-description">
            Some things are easier to write than to say.
          </p>
        </div>

        <div className="letter-stage">
          <button
            type="button"
            className={`envelope ${letterOpen ? "envelope-open" : ""}`}
            onClick={() => setLetterOpen((previous) => !previous)}
            aria-expanded={letterOpen}
            aria-controls="letter-paper"
          >
            <span className="envelope-label">A LITTLE NOTE FOR BIA</span>
            <span className="envelope-flap" />
            <span className="envelope-heart">♡</span>

            <span className="envelope-hint">
              {letterOpen ? "CLICK TO CLOSE" : "CLICK TO OPEN"}
            </span>
          </button>

          {letterOpen && (
            <div className="letter-paper letter-visible" id="letter-paper">
              <p className="letter-kicker">A LITTLE NOTE FOR BIA</p>

              <h3>Dear Bia,</h3>

              <p>Happy 22nd birthday.</p>

              <p>
                I hope the coming year brings you more happiness, beautiful
                experiences, and countless reasons to smile. I hope you never
                forget how special you are and how much you deserve all the
                good things in this world.
              </p>

              <p>
                Thank you for being you. May life always be kind to you, and
                may every dream you carry find its way home.
              </p>

              <p>
                Keep growing, keep smiling, and never stop being the person
                you are.
              </p>

              <p>With love, always ♡</p>

              <span className="letter-signature">For Bia.</span>
            </div>
          )}
        </div>
      </section>

      <section className="ending-section" id="ending">
        <div className="ending-content">
          <p className="eyebrow">TO WHAT COMES NEXT</p>

          <h2>
            Here&apos;s to you,
            <br />
            and all the <em>beautiful things</em>
            <br />
            yet to come.
          </h2>

          <p className="ending-description">
            May the year ahead bring you more reasons to smile, more
            beautiful memories, and everything your heart has been quietly
            wishing for.
          </p>

          <p className="ending-birthday">
            Happy 22nd Birthday, Bia.
          </p>

          <span className="ending-divider">♡</span>

          <p className="ending-small">WITH LOVE, ALWAYS.</p>
        </div>

        <button
          type="button"
          className="secret-button"
          onClick={() => setSecretOpen((previous) => !previous)}
          aria-expanded={secretOpen}
          aria-controls="secret-message"
        >
          {secretOpen ? "CLOSE YOUR SECRET" : "A LITTLE SECRET FOR YOU ♡"}
        </button>

        {secretOpen && (
          <div className="secret-message" id="secret-message">
            <span>JUST BETWEEN US</span>

            <p>
              If I could make one wish today, it would be to see you happy,
              not just today, but throughout the years ahead.
            </p>

            <strong>Always cheering for you. ♡</strong>
          </div>
        )}

        <footer className="ending-footer">
          <a href="#home">BACK TO THE BEGINNING</a>
        </footer>
      </section>

      <MusicPlayer />
    </main>
  );
}
