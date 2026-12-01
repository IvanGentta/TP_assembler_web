"use client";

import { useState } from "react";
import DosPlayer from "../components/DosPlayer";
import { FiGithub } from "react-icons/fi";
import Link from "next/link";

export default function Home() {
  const [sessionKey, setSessionKey] = useState(0);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 gap-6">
      <header className="text-center space-y-1.5">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          ASCII Paint — 8086 Assembly
        </h1>
      </header>

      <DosPlayer key={sessionKey} bundleUrl="/paint.jsdos" />

      <section className="max-w-4xl w-full flex items-center justify-between bg-blue-700 p-4 rounded-xl text-md text-black">
        <button
          onClick={() => setSessionKey((prev) => prev + 1)}
          className="p-3! rounded-lg border-2! border-black! font-bold cursor-pointer bg-red-500! hover:bg-red-400!"
        >
          Reiniciar programa
        </button>
        <div className="flex gap-2">
          <Link
            href="https://portfolio-ivangentta.vercel.app/"
            rel="noopener noreferrer"
          >
            <button className="p-3! rounded-lg border-2! border-black! font-bold cursor-pointer bg-amber-400! hover:bg-amber-300!">
              Volver al portfolio
            </button>
          </Link>
          <Link
            href="https://github.com/IvanGentta/TP_assembler"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="flex items-center gap-2 p-3! rounded-lg border-2! border-black! font-bold cursor-pointer bg-amber-400! hover:bg-amber-300!">
              REPO <FiGithub />
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}
