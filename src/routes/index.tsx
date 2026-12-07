import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Targo — Scaling the platform for your business" },
      { name: "description", content: "Targo builds the testing infrastructure modern teams rely on." },
      { property: "og:title", content: "Targo — Scaling the platform for your business" },
      { property: "og:description", content: "Automated pipelines and full-scale QA audits. Ship fast, break nothing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Quantico:wght@400;700&display=swap" },
    ],
  }),
  component: Index,
});

function AutoVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const play = () => { const v = ref.current; if (!v) return; v.muted = true; if (v.paused) v.play()?.catch(() => {}); };
    play();
    const id = setInterval(play, 1000);
    document.addEventListener("click", play, { once: true });
    document.addEventListener("touchstart", play, { once: true });
    return () => { clearInterval(id); document.removeEventListener("click", play); document.removeEventListener("touchstart", play); };
  }, []);
  return <video ref={ref} className={className} src={src} autoPlay muted loop playsInline preload="auto" />;
}

const links = ["HOME", "ABOUT", "CONTACT US"];

function Index() {
  const [open, setOpen] = useState(false);
  return (
    <main className="tg">
      <section className="hero">
        <AutoVideo className="hero-vid" src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260823_050407_500d0339-ab28-41c1-9688-132a74a3b5aa.mp4" />
        <div className="scrim" />
        <nav className="nav">
          <div className="logo"><div className="logo-c"><i /></div><span>targo</span></div>
          <div className="links">{links.map((l) => <a key={l} href="#">{l}</a>)}</div>
          <button className="cbtn">
            <svg width="17" height="13" viewBox="0 0 17 13" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="0.7" y="0.7" width="15.6" height="11.6" /><path d="M1 1l7.5 6L16 1" /></svg>
            Contact us
          </button>
          <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /><i /></button>
          {open && <div className="mmenu">{links.map((l) => <a key={l} href="#">{l}</a>)}</div>}
        </nav>
        <h1 className="h1">
          <span>Scaling</span><span>the</span><span>platform</span>
          <span className="in">for</span><span className="in">your</span><span className="in acc">business</span>
        </h1>
        <div className="cta-wrap"><button className="cta">Get started</button></div>
      </section>
      <section className="about">
        <div className="about-l">
          <h2><span>About</span><span className="ai acc">Business</span></h2>
          <p>Targo builds the testing infrastructure modern teams rely on. From automated pipelines to full-scale QA audits, we make sure your software ships fast and breaks nothing. Hundreds of releases, zero surprises.</p>
          <button className="cta">Learn more</button>
        </div>
        <div className="about-r">
          <AutoVideo src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260823_063501_2e2c8971-de1e-473a-8611-a0c9ae7ee186.mp4" />
          <div className="tint" />
        </div>
      </section>
    </main>
  );
}
