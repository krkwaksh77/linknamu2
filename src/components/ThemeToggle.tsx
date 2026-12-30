"use client";

export default function ThemeToggle() {
  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // 저장소가 차단된 브라우저에서는 현재 화면에만 적용됩니다.
    }
  }

  const icon = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  } as const;

  return (
    <button
      type="button"
      onClick={toggle}
      className="grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-kingfisher-600 dark:hover:bg-night-700 dark:focus-visible:outline-kingfisher-300"
    >
      {/* 현재 테마는 CSS로 구분해 서버/클라이언트 렌더링 불일치를 피합니다. */}
      <span className="dark:hidden">
        <svg {...icon} className="h-5 w-5">
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
        </svg>
        <span className="sr-only">다크모드로 전환</span>
      </span>
      <span className="hidden dark:inline">
        <svg {...icon} className="h-5 w-5">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        <span className="sr-only">라이트모드로 전환</span>
      </span>
    </button>
  );
}
