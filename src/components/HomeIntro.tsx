"use client";

import Image from "next/image";
import { Reveal } from "@/components/Reveal";

export function HomeIntro() {
  return (
    <section id="intro" className="intro" aria-label="Introduction">
      <Reveal className="intro-text">
        <p className="intro-lead">
          I am a{" "}
          <mark className="hl hl-pink">CS &amp; Technology student</mark> who loves{" "}
          <mark className="hl hl-yellow">building systems</mark>. I turn ideas into{" "}
          <mark className="hl hl-green">working interfaces and applied experiments</mark>, and
          explore <mark className="hl hl-peach">computer vision and AI</mark> along the way.
        </p>
      </Reveal>

      <Reveal className="intro-photo" delay={0.08}>
        <div className="photo-frame">
          <Image
            src="/images/profile.jpg"
            alt="Shamik Das"
            width={640}
            height={800}
            className="photo"
            priority
          />
        </div>
      </Reveal>
    </section>
  );
}
