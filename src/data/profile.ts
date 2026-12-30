export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// 지금은 보여 주기용 더미 값입니다. 이 파일만 수정하면 메인 페이지 내용이 바뀝니다. 사진은 public/ 폴더에 넣으세요.
export const profile: Profile = {
  name: "Wide Skies",
  bio: "AI 개발에 관심이 많아요",
  image: "/profile.jpg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/krkwaksh77" },
    { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
    { id: "instagram", title: "Instagram", url: "https://example.com/instagram" },
    { id: "blog", title: "Blog", url: "https://example.com/blog" },
  ],
};
