"use client";

import { useEffect } from "react";

// 사이트 전체의 가벼운 움직임을 한곳에서 켠다.
// 1) [data-reveal]: 화면에 들어오면 .is-in 을 붙여 부드럽게 나타나게 한다.
// 2) .site-header: 아래로 내리면 숨고, 위로 올리면 돌아온다.
// 3) [data-count]: 숫자가 0부터 목표값까지 올라간다(예: "25+" → 0…25+).
// '동작 줄이기'를 켠 사용자에게는 아무것도 움직이지 않는다(html.motion 을 붙이지 않음).
export function SiteMotion() {
  useEffect(() => {
    const root = document.documentElement;
    (window as unknown as { __motionReady?: boolean }).__motionReady = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      root.classList.remove("motion");
      return;
    }

    // 1) 나타나기
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    // 빠르게 내리거나 메뉴로 건너뛰어 지나친 내용도 빠짐없이 보이게 한다
    const revealPassed = () => {
      const limit = window.innerHeight;
      document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => {
        if (el.getBoundingClientRect().top < limit) {
          el.classList.add("is-in");
          io.unobserve(el);
        }
      });
    };

    // 3) 숫자 올라가기
    const countIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          countIo.unobserve(e.target);
          const el = e.target as HTMLElement;
          const raw = el.dataset.count ?? el.textContent ?? "";
          const m = raw.match(/^(\D*)(\d+)(.*)$/);
          if (!m) continue;
          const [, pre, num, post] = m;
          const target = Number(num);
          // 연도(예: 2005)는 0부터 세면 어색하므로 가까운 값에서 시작한다.
          const from = target >= 1900 ? target - 20 : 0;
          const dur = 1400;
          const t0 = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - t0) / dur);
            const k = 1 - Math.pow(1 - p, 4);
            el.textContent = `${pre}${Math.round(from + (target - from) * k)}${post}`;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 },
    );
    document.querySelectorAll("[data-count]").forEach((el) => countIo.observe(el));

    // 2) 헤더
    const header = document.querySelector<HTMLElement>(".site-header");
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (header) {
          const goingDown = y > lastY + 4;
          const goingUp = y < lastY - 4;
          if (y < 120 || goingUp) header.dataset.hidden = "false";
          else if (goingDown) header.dataset.hidden = "true";
          header.dataset.scrolled = y > 8 ? "true" : "false";
        }
        if (Math.abs(y - lastY) > 4) lastY = y;
        revealPassed();
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", revealPassed);
    revealPassed();
    // 메뉴로 이동(포커스)할 때는 헤더가 다시 보이게
    const onFocus = () => header && (header.dataset.hidden = "false");
    header?.addEventListener("focusin", onFocus);

    return () => {
      io.disconnect();
      countIo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", revealPassed);
      header?.removeEventListener("focusin", onFocus);
    };
  }, []);

  return null;
}
