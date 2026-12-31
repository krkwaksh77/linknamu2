"use client";

import type { LinkItem } from "@/data/profile";

type Props = Pick<LinkItem, "title" | "url"> & {
  count: number;
  onTrack: () => void;
  primary?: boolean;
};

// 첫 번째 링크만 청록색으로 채워 강조합니다.
const primaryStyle = "bg-kingfisher-600 text-white hover:bg-kingfisher-700 active:bg-ink";
const defaultStyle =
  "bg-cream hover:bg-ink hover:text-white active:bg-ink active:text-white dark:bg-night-700 dark:hover:bg-cream dark:hover:text-ink dark:active:bg-cream dark:active:text-ink";

export default function LinkCard({ title, url, count, onTrack, primary = false }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onTrack}
      onAuxClick={(event) => {
        if (event.button === 1) onTrack(); // 휠 클릭으로 새 탭 열기
      }}
      className={`relative flex min-h-14 w-full items-center justify-center rounded-full px-[4.5rem] py-3 text-center font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-kingfisher-600 dark:focus-visible:outline-kingfisher-300 ${primary ? primaryStyle : defaultStyle}`}
    >
      <span className="min-w-0 break-words">{title}</span>
      <span className="absolute right-5 text-xs font-normal tabular-nums">
        <span className="sr-only">클릭 수 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
      <span className="sr-only"> (새 창에서 열림)</span>
    </a>
  );
}
