import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="sm:grid sm:min-h-dvh sm:place-items-center sm:py-10">
      {/* 모바일은 화면 전체, 넓은 화면에서는 와이어프레임처럼 둥근 테두리 안에 표시합니다. */}
      <main className="relative min-h-dvh w-full px-5 pb-12 pt-16 sm:min-h-[46rem] sm:max-w-sm sm:rounded-[2.5rem] sm:border-2 sm:border-leaf-300 dark:sm:border-night-700">
        <div className="absolute right-4 top-4">
          <ThemeToggle />
        </div>
        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
        <div className="mx-auto mt-8 w-full max-w-72">
          <LinkList links={profile.links} />
        </div>
      </main>
    </div>
  );
}
