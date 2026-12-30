import Image from "next/image";
import type { Profile } from "@/data/profile";

type Props = Pick<Profile, "name" | "bio" | "image">;

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={176}
        height={176}
        priority
        className="h-44 w-44 rounded-full object-cover ring-4 ring-white dark:ring-night-700"
      />
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-balance text-base text-leaf-900/75 dark:text-leaf-100/80">{bio}</p>
    </header>
  );
}
