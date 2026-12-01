"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

interface DosPlayerProps {
  bundleUrl: string;
}

export default function DosPlayer({ bundleUrl }: DosPlayerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    // Si el script ya estaba cargado de una renderización anterior (ej. al reiniciar)
    if ((window as any).Dos && !scriptLoaded) {
      setScriptLoaded(true);
    }
  }, [scriptLoaded]);

  useEffect(() => {
    if (!scriptLoaded || !rootRef.current) return;

    const Dos = (window as any).Dos;
    let dosInstance: any = null;

    if (Dos) {
      dosInstance = Dos(rootRef.current, {
        url: bundleUrl,
        autoStart: true,
        kiosk: true,
        pathPrefix: "/js-dos/",
        onEvent: (event: string, ci: any) => {
          if (event === "ci-ready" && ci) {
            // Envía "MAIN.EXE" y Enter directo a la consola de DOS apenas monta C:\
            const cmd = "MAIN.EXE\r";
            for (let i = 0; i < cmd.length; i++) {
              const code = cmd.charCodeAt(i);
              ci.sendKeyEvent(code, true);
              ci.sendKeyEvent(code, false);
            }
          }
        },
      });
    }

    return () => {
      if (dosInstance && typeof dosInstance.stop === "function") {
        dosInstance.stop();
      }
    };
  }, [scriptLoaded, bundleUrl]);

  return (
    <>
      <Script
        src="/js-dos/js-dos.js"
        strategy="afterInteractive"
        onLoad={() => setScriptLoaded(true)}
      />
      <div className="w-full max-w-4xl aspect-4/3 mx-auto border border-zinc-800 rounded-xl overflow-hidden shadow-2xl bg-black">
        <div ref={rootRef} className="w-full h-full" />
      </div>
    </>
  );
}
