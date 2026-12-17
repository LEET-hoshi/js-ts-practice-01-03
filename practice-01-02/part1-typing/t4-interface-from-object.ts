interface Author {
  id: number;
  name: string;
  avatarUrl?: string;
}

interface PostComment {
  author: Author;
  text: string;
  likes: number;
}

interface Post {
  id: number;
  title: string;
  tags: string[];
  publishedAt?: string;
  author: Author;
  comments: PostComment[];
}
const post: Post = {
  id: 7,
  title: "TypeScript за 10 минут",
  tags: ["ts", "js"],
  publishedAt: "2026-09-20",
  author: { id: 1, name: "Аня", avatarUrl: "anya.png" },
  comments: [
    { author: { id: 2, name: "Борис" }, text: "Круто!", likes: 3 },
  ],
};

export {  };
