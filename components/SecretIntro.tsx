
"use client";

import { useEffect, useState } from "react";

type SecretIntroProps = {
  onComplete: () => void;
};

export default function SecretIntro({
  onComplete,
}: SecretIntroProps) {
  const [showMessage, setShowMessage] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const messageTimer = setTimeout(() => {
      setShowMessage(true);
    }, 1800);

    const leaveTimer = setTimeout(() => {
      setIsLeaving(true);
    }, 5500);

    const finishTimer = setTimeout(() => {
      onComplete();
    }, 6500);

    return () => {
      document.body.style.overflow = previousOverflow;
      clearTimeout(messageTimer);
      clearTimeout(leaveTimer);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f4efe6",
        opacity: isLeaving ? 0 : 1,
        transition: "opacity 1s ease",
        pointerEvents: "auto",
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "24px",
          opacity: showMessage ? 1 : 0,
          transform: showMessage
            ? "translateY(0)"
            : "translateY(10px)",
          transition: "opacity 1.2s ease, transform 1.2s ease",
        }}
      >
        <p
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "10px",
            letterSpacing: "3px",
            color: "#83766d",
            marginBottom: "18px",
          }}
        >
          JUST A LITTLE PLACE
        </p>

        <h1
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "clamp(25px, 5vw, 38px)",
            fontWeight: 400,
            color: "#493a32",
            margin: 0,
          }}
        >
          Nothing special here.
        </h1>

        <p
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "13px",
            color: "#83766d",
            marginTop: "16px",
            letterSpacing: "0.3px",
          }}
        >
          Just another ordinary little page.
        </p>
      </div>
    </div>
  );
}
