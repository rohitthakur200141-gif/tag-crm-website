import { useEffect, useRef, useState } from "react";
import voice from "../content/voice.json";

// Reads the page aloud. The audio is made once by scripts/voice.py and only
// downloaded when someone presses the button.
export default function Listen({ item, hi }) {
  const clip = hi ? null : voice[item.key];
  const audio = useRef(null);
  const [state, setState] = useState("idle");
  useEffect(() => {
    const stop = () => audio.current?.pause();
    window.addEventListener("pagehide", stop);
    return () => {
      window.removeEventListener("pagehide", stop);
      stop();
    };
  }, []);
  if (!clip) return null;

  function toggle() {
    const player = audio.current;
    if (player.error) player.load();
    else if (!player.paused) return player.pause();
    player.play().catch((e) => {
      // Pausing before the sound has loaded is not a failure.
      if (e.name !== "AbortError") setState("failed");
    });
  }
  const minutes = Math.floor(clip.seconds / 60),
    seconds = String(clip.seconds % 60).padStart(2, "0");
  const label = {
    idle: "Listen · " + minutes + ":" + seconds,
    playing: "Pause",
    paused: "Continue listening",
    failed: "Sound didn’t load. Try again",
  }[state];
  return (
    <>
      <button type="button" className="listen" onClick={toggle}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d={
              state === "playing"
                ? "M8 5V19M16 5V19"
                : "M4 10V14H8L13 18V6L8 10ZM16.5 9A4 4 0 0 1 16.5 15M19 6.5A8 8 0 0 1 19 17.5"
            }
          />
        </svg>
        {label}
      </button>
      <audio
        ref={audio}
        src={"/voice/" + item.key + ".mp3?v=" + clip.sound}
        preload="none"
        onPlay={() => setState("playing")}
        onPause={({ target: p }) =>
          setState(p.error ? "failed" : p.ended ? "idle" : "paused")
        }
        onEnded={() => setState("idle")}
        onError={() => setState("failed")}
      />
    </>
  );
}
