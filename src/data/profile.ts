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
  name: "홍길동",
  bio: "한 줄 소개가 들어갈 자리입니다.",
  image: "/profile.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://example.com/github" },
    { id: "linkedin", title: "LinkedIn", url: "https://example.com/linkedin" },
    { id: "instagram", title: "Instagram", url: "https://example.com/instagram" },
    { id: "blog", title: "Blog", url: "https://example.com/blog" },
  ],
};
