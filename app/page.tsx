"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";

/* =========================
   RANK SYSTEM
========================= */
function getRank(points: number) {
  if (points < 30) return "SUB5";
  if (points < 70) return "LTN";
  if (points < 120) return "MTN";
  return "HTN";
}

/* =========================
   HOME HUB
========================= */
function Home({
  onEnterQueue,
  onOpenProfile,
  onOpenLeaderboard,
  onOpenShop,
}: any) {
  return (
    <motion.div className="min-h-screen text-white bg-gradient-to-b from-black via-zinc-950 to-black flex flex-col items-center justify-center relative overflow-hidden">

      {/* background glow */}
      <div className="absolute w-[600px] h-[600px] bg-white/5 blur-3xl rounded-full" />

      <motion.h1 className="text-6xl font-black z-10">
        Mog of the Day
      </motion.h1>

      <p className="text-zinc-400 mt-4 z-10">
        1v1 battles. Rank up. Become the mog.
      </p>

      {/* MAIN MENU */}
      <div className="mt-10 flex flex-col gap-3 z-10 w-[260px]">

        <button
          onClick={onEnterQueue}
          className="bg-white text-black py-3 rounded-xl font-semibold hover:scale-[1.03] transition"
        >
          ⚔️ 1v1 Battle
        </button>

        <button
          onClick={onOpenLeaderboard}
          className="bg-zinc-900 border border-zinc-800 py-3 rounded-xl hover:scale-[1.03] transition"
        >
          🏆 Leaderboard (Chads & Stacys)
        </button>

        <button
          onClick={onOpenProfile}
          className="bg-zinc-900 border border-zinc-800 py-3 rounded-xl hover:scale-[1.03] transition"
        >
          👤 Profile
        </button>

        <button
          onClick={onOpenShop}
          className="bg-zinc-900 border border-zinc-800 py-3 rounded-xl hover:scale-[1.03] transition"
        >
          🛒 Shop (Cosmetics + Boosts)
        </button>

      </div>
    </motion.div>
  );
}

/* =========================
   PROFILE
========================= */
function Profile({ onBack }: any) {
  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-center bg-black">

      <h1 className="text-3xl font-bold">Your Profile</h1>

      <input
        placeholder="Username"
        className="mt-4 p-2 rounded bg-zinc-900"
      />

      <textarea
        placeholder="Bio"
        className="mt-3 p-2 rounded bg-zinc-900 w-[300px] h-[100px]"
      />

      <button className="mt-4 px-6 py-2 bg-white text-black rounded-xl">
        Save Profile
      </button>

      <button onClick={onBack} className="mt-6 text-zinc-400">
        Back
      </button>

    </div>
  );
}

/* =========================
   LEADERBOARD
========================= */
function Leaderboard({ onBack }: any) {
  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-center bg-black">

      <h1 className="text-3xl font-bold">Top Moggers</h1>

      <div className="mt-6 flex flex-col gap-3 w-[300px]">

        <div className="bg-zinc-900 p-3 rounded-xl flex justify-between">
          <span>🔥 Chad #1</span>
          <span>HTN</span>
        </div>

        <div className="bg-zinc-900 p-3 rounded-xl flex justify-between">
          <span>💅 Stacy #1</span>
          <span>HTN</span>
        </div>

        <div className="bg-zinc-900 p-3 rounded-xl flex justify-between">
          <span>@user_three</span>
          <span>MTN</span>
        </div>

      </div>

      <button onClick={onBack} className="mt-6 text-zinc-400">
        Back
      </button>

    </div>
  );
}

/* =========================
   SHOP (COSMETICS)
========================= */
function Shop({ onBack }: any) {
  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-center bg-black">

      <h1 className="text-3xl font-bold">Shop</h1>

      <div className="mt-6 flex flex-col gap-3 w-[300px]">

        <div className="bg-zinc-900 p-3 rounded-xl">
          👑 Profile Crown (Cosmetic)
        </div>

        <div className="bg-zinc-900 p-3 rounded-xl">
          ⚡ XP Boost (x2 wins)
        </div>

        <div className="bg-zinc-900 p-3 rounded-xl">
          🔥 Glow Frame
        </div>

      </div>

      <button onClick={onBack} className="mt-6 text-zinc-400">
        Back
      </button>

    </div>
  );
}

/* =========================
   CAMERA (PLACEHOLDER)
========================= */
function CameraScreen({ onDone }: any) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="text-center">
        <h1 className="text-xl">Live Camera Snapshot</h1>
        <p className="text-zinc-400 mt-2">
          (real webcam system will go here)
        </p>

        <button
          onClick={onDone}
          className="mt-6 px-6 py-2 bg-white text-black rounded-xl"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

/* =========================
   BATTLE (UNCHANGED CORE LOGIC STYLE)
========================= */
function Battle({ onExit, onRematch }: any) {
  const [timeLeft, setTimeLeft] = useState(30);
  const [ended, setEnded] = useState(false);

  const urgent = timeLeft <= 10;

  useEffect(() => {
    if (timeLeft <= 0) return setEnded(true);
    const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft]);

  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-center bg-black">

      <h1 className="text-3xl font-bold">1v1 Battle</h1>

      <div className={`mt-2 ${urgent ? "text-red-500 animate-pulse" : "text-zinc-400"}`}>
        Ends in {timeLeft}s
      </div>

      {!ended ? (
        <p className="mt-6 text-zinc-500">Battle UI goes here...</p>
      ) : (
        <div className="mt-6 flex flex-col gap-3">

          <button
            onClick={onRematch}
            className="bg-white text-black px-6 py-2 rounded-xl"
          >
            Rematch
          </button>

          <button
            onClick={onExit}
            className="border border-zinc-700 px-6 py-2 rounded-xl"
          >
            Exit
          </button>

        </div>
      )}
    </div>
  );
}

/* =========================
   ROOT APP FLOW
========================= */
export default function Page() {
  const [screen, setScreen] = useState("home");

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/bg-music.mp3");
      audioRef.current.loop = true;
    }

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <main>

      <AnimatePresence mode="wait">

        {screen === "home" && (
          <Home
            key="home"
            onEnterQueue={() => setScreen("camera")}
            onOpenProfile={() => setScreen("profile")}
            onOpenLeaderboard={() => setScreen("leaderboard")}
            onOpenShop={() => setScreen("shop")}
          />
        )}

        {screen === "profile" && (
          <Profile key="profile" onBack={() => setScreen("home")} />
        )}

        {screen === "leaderboard" && (
          <Leaderboard key="lb" onBack={() => setScreen("home")} />
        )}

        {screen === "shop" && (
          <Shop key="shop" onBack={() => setScreen("home")} />
        )}

        {screen === "camera" && (
          <CameraScreen
            key="camera"
            onDone={() => setScreen("battle")}
          />
        )}

        {screen === "battle" && (
          <Battle
            key="battle"
            onExit={() => setScreen("home")}
            onRematch={() => setScreen("camera")}
          />
        )}

      </AnimatePresence>

      {/* MUSIC BUTTON */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 w-12 h-12 bg-white text-black rounded-full"
      >
        {playing ? "⏸" : "▶"}
      </button>

    </main>
  );
}