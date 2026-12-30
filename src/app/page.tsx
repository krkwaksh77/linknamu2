import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <div className="sm:grid sm:min-h-dvh sm:place-items-center sm:py-10">
      {/* 모바일은 화면 전체, 넓은 화면에서는 둥근 패널 안에 표시합니다. */}
      <main className="relative min-h-dvh w-full bg-white px-5 pb-12 pt-16 dark:bg-night-950 sm:min-h-0 sm:max-w-sm sm:rounded-[2.5rem] sm:shadow-xl sm:shadow-black/10 dark:sm:bg-night-900">
        <div className="absolute right-4 top-4">
          <ThemeToggle />
        </div>
        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
        <div className="mx-auto mt-9 w-full max-w-[19rem]">
          <LinkList links={profile.links} />
        </div>
      </main>
    </div>
  );
}
