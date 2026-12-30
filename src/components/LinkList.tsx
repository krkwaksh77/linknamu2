import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  return (
    <nav aria-label="링크 목록">
      <ul className="space-y-3">
        {links.map((link, index) => (
          <li key={link.id}>
            <LinkCard {...link} primary={index === 0} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
