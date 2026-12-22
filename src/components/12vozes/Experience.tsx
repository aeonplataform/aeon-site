"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { EXPERIENCE, WAVE } from "./data";

/** Doze partes da experiência. Conforme a leitura avança, cada uma acende uma linha da onda. */
export function Experience() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const steps = [...(root.current?.querySelectorAll("[data-step]") ?? [])];
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = window.innerHeight * 0.5;
      setActive(Math.max(0, steps.filter((el) => el.getBoundingClientRect().top < line).length - 1));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const starts = EXPERIENCE.map((_, g) => EXPERIENCE.slice(0, g).reduce((n, s) => n + s.items.length, 0));
  const stage = starts.findLastIndex((s) => active >= s);

  return (
    <div ref={root} className="lg:grid lg:grid-cols-12 lg:gap-16">
      <div aria-hidden className="sticky top-16 z-10 -mx-5 bg-[#ebdfd1] px-5 py-3 lg:top-[14vh] lg:col-span-5 lg:mx-0 lg:h-[72vh] lg:self-start lg:bg-transparent lg:p-0">
        <div className="relative hidden h-[calc(100%-6.5rem)] overflow-hidden lg:block">
          {EXPERIENCE.map((s, g) => (
            <div key={s.title} className={`vz-swap absolute inset-0 ${stage === g ? "is-on" : ""}`}>
              <Image src={s.image.src} alt="" fill sizes="(min-width: 1024px) 38vw, 1px" className="object-cover" style={{ objectPosition: s.image.position }} />
            </div>
          ))}
        </div>
        <p className="vz-note mt-3 hidden min-h-[1.3rem] text-[#6b584e] lg:block">{EXPERIENCE[stage].image.caption}</p>
        <div className="flex items-center justify-between lg:mt-3">
          <div className="vz-meter">
            {WAVE.map((h, i) => (
              <span key={i} className={i <= active ? "is-on" : ""} style={{ "--h": `${h}%` } as React.CSSProperties} />
            ))}
          </div>
          <p className="vz-title text-[1.15rem] text-[#2a1021] italic">{EXPERIENCE[stage].title}</p>
        </div>
      </div>

      <div className="lg:col-span-7">
        {EXPERIENCE.map((s, g) => (
          <section key={s.title} aria-label={s.title} className={g ? "mt-20 lg:mt-36" : "mt-6 lg:mt-[12vh]"}>
            <figure className="mb-8 lg:mb-0">
              <div className="relative aspect-[5/4] overflow-hidden lg:hidden">
                <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 1024px) 1px, 100vw" className="object-cover" style={{ objectPosition: s.image.position }} />
              </div>
              {s.image.caption && <figcaption className="vz-note mt-3 text-[#6b584e] lg:sr-only">{s.image.caption}</figcaption>}
            </figure>
            <h3 className="vz-label text-[#6b584e]">{s.title}</h3>
            <ul className="mt-5">
              {s.items.map((item, i) => {
                const n = starts[g] + i;
                return (
                  <li
                    key={item}
                    data-step={n}
                    className={`vz-step vz-title py-4 text-[clamp(1.75rem,1.2rem+2.3vw,3.1rem)] leading-[1.1] lg:py-6 ${active === n ? "is-on" : ""}`}
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
