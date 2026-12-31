"use client";
import { useEffect } from "react";

export default function Animations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = document.querySelectorAll(".text, .photo, .stat, .work > *");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    items.forEach((item, i) => {
      item.classList.add("reveal");
      item.style.transitionDelay = `${(i % 3) * 120}ms`;
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
