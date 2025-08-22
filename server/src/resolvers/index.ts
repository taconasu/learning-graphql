import type { Book } from "../generated/graphql";

export const resolvers = {
  Query: {
    books: (): Book[] => [
      {
        title: "すごい本",
        author: "ほげ太郎",
      },
      {
        title: "めっちゃすごい本",
        author: "ふが太郎",
      },
    ],
  },
};
