"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Counts>({});

  // 클릭 수는 늘기만 하므로, 응답 순서가 뒤바뀌어도 더 큰 값을 남기면 최신 값이 됩니다.
  function mergeCounts(next: Counts) {
    setCounts((prev) => {
      const merged = { ...prev };
      for (const [id, count] of Object.entries(next)) {
        merged[id] = Math.max(merged[id] ?? 0, count);
      }
      return merged;
    });
  }

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Counts>;
      })
      .then(mergeCounts)
      .catch((error) => {
        if (!controller.signal.aborted) console.error("클릭 수 조회 실패:", error);
      });
    return () => controller.abort();
  }, []);

  // 집계가 실패해도 링크 이동에는 영향을 주지 않습니다.
  async function trackClick(id: string) {
    try {
      // keepalive: 페이지를 떠나더라도 요청이 끝까지 전송됩니다.
      const res = await fetch(`/api/clicks/${encodeURIComponent(id)}`, {
        method: "POST",
        keepalive: true,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const { count } = (await res.json()) as { count: number };
      mergeCounts({ [id]: count });
    } catch (error) {
      console.error("클릭 수 저장 실패:", error);
    }
  }

  return (
    <nav aria-label="링크 목록">
      <ul className="space-y-3">
        {links.map((link, index) => (
          <li key={link.id}>
            <LinkCard
              title={link.title}
              url={link.url}
              count={counts[link.id] ?? 0}
              onTrack={() => trackClick(link.id)}
              primary={index === 0}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
