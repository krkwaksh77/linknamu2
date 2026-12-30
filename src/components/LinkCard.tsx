"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ id, title, url }: LinkItem) {
  // 집계가 실패해도 링크 이동에는 영향을 주지 않습니다.
  function trackClick() {
    navigator.sendBeacon(`/api/clicks/${encodeURIComponent(id)}`);
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackClick}
      onAuxClick={(event) => {
        if (event.button === 1) trackClick(); // 휠 클릭으로 새 탭 열기
      }}
      className="flex min-h-14 w-full items-center justify-center rounded-xl border border-leaf-300 bg-white px-5 py-3 text-center font-semibold transition-colors hover:border-leaf-600 hover:bg-leaf-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-leaf-600 active:bg-leaf-900 active:text-white dark:border-night-700 dark:bg-night-900 dark:hover:border-leaf-300 dark:hover:bg-leaf-300 dark:hover:text-night-950 dark:focus-visible:outline-leaf-300 dark:active:bg-leaf-100 dark:active:text-night-950"
    >
      <span className="min-w-0 break-words">{title}</span>
      <span className="sr-only"> (새 창에서 열림)</span>
    </a>
  );
}
