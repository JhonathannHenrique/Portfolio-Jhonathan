import { useEffect, useState } from "react";
import useHydrated from "../useHydrated";
import "./Typewriter.css";

const reduceMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Typewriter({
  words,
  typingSpeed = 70,
  deletingSpeed = 40,
  pauseDuration = 2200,
  className = "",
}) {
  const [wordIndex, setWordIndex] = useState(0);
  // Starts empty on the server and in the browser alike, so hydration matches.
  const hydrated = useHydrated();
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    const currentWord = words[wordIndex];

    if (!isDeleting && subIndex === currentWord.length) {
      const pause = setTimeout(() => setIsDeleting(true), pauseDuration);
      return () => clearTimeout(pause);
    }

    if (isDeleting && subIndex === 0) {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (isDeleting ? -1 : 1)),
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={`typewriter ${className}`}>
      {reduceMotion ? (hydrated ? words[0] : "") : words[wordIndex].substring(0, subIndex)}
      <span className="typewriter__cursor" aria-hidden="true">
        |
      </span>
    </span>
  );
}
