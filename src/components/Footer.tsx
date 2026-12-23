"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="site-footer" id="contact" role="contentinfo">
      <div className="footer-inner">
        <Reveal className="footer-cta">
          <p className="footer-statement">
            Open to internships, collaborations, and interesting build problems.
          </p>
          <div className="footer-links">
            <a href={`mailto:${site.email}`}>Email</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href={site.resume} target="_blank" rel="noopener noreferrer">
              Resume ↗
            </a>
          </div>
          <div className="email-box">
            <span>
              reach out to me at : <span className="email-address">{site.email}</span>
            </span>
            <button
              type="button"
              className="copy-btn"
              aria-label="Copy email address"
              title="Copy to clipboard"
              onClick={copyEmail}
            >
              {copied ? (
                <span className="copied">Copied</span>
              ) : (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect
                    x="9"
                    y="9"
                    width="13"
                    height="13"
                    rx="2"
                    ry="2"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              )}
            </button>
          </div>
        </Reveal>

        <Reveal className="footer-stage" delay={0.08}>
          <div className="stage">
            <img src="/pixel/desk.svg" alt="" className="stage-desk" />
            <img src="/pixel/coder.svg" alt="" className="stage-coder" />
            <div className="stage-bubble">
              <span>ship something today</span>
            </div>
          </div>
        </Reveal>

        <div className="footer-meta">
          <span>{site.name}</span>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}
