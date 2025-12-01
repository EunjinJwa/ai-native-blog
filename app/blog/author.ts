export type Author = {
  name: string
  avatar: string
  bio: string
  social?: {
    github?: string
    twitter?: string
    linkedin?: string
  }
}

export const defaultAuthor: Author = {
  name: 'Eunjin Jwa',
  avatar: 'https://github.com/EunjinJwa.png',
  bio: '개발과 글쓰기를 좋아하는 프론트엔드 개발자입니다.',
  social: {
    github: 'https://github.com/EunjinJwa',
  },
}
