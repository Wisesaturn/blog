import { type HomeContent } from '@/pages/home';

import { parseCreatedAt } from '@/features/post-filter';

import { CATEGORY_DATA, type IPost } from '@/entities/post';
import { sortProjects, type IProject } from '@/entities/project';
import { type ISnippet } from '@/entities/snippet';

/** 홈에 보여 주는 최근 글 수 */
export const HOME_POST_LIMIT = 5;
/** 홈에 보여 주는 스니펫 수 */
export const HOME_SNIPPET_LIMIT = 3;
/** 홈에 보여 주는 프로젝트 수 */
export const HOME_PROJECT_LIMIT = 2;

/**
 * @description `createdAt` 최신순으로 정렬한 새 배열을 만든다. 작성일을 읽지 못한 항목은 맨 뒤에 둔다
 * @param items 정렬할 항목. 바꾸지 않는다
 * @returns 최신순으로 정렬한 새 배열
 */
function sortByRecent<T extends { createdAt: string }>(items: T[]): T[] {
  const timeOf = (item: T) => {
    const time = parseCreatedAt(item.createdAt).getTime();
    return Number.isNaN(time) ? -Infinity : time;
  };
  return [...items].sort((a, b) => timeOf(b) - timeOf(a));
}

/**
 * @description 전체 글, 스니펫, 프로젝트 목록에서 홈에 그릴 것만 골라 필요한 필드만 남긴다
 *
 * 홈은 prerender 로 굽는다. 목록 전체를 넘기면 홈 HTML 과 `.data` 에 쓰지 않는 글까지 실리므로 여기서 줄인다.
 * 정렬은 `createdAt` 으로 한다. `lastmod` 는 다시 발행하면 한꺼번에 바뀌어 옛 글이 위로 올라온다.
 * @param params.posts 전체 글 목록. 순서는 상관없다
 * @param params.snippets 전체 스니펫 목록
 * @param params.projects 전체 프로젝트 목록
 * @returns 최근 글, 글이 있는 카테고리와 글 수, 최근 스니펫, 프로젝트
 */
export default function buildHomeContent({
  posts,
  snippets,
  projects,
}: {
  posts: Omit<IPost, 'body'>[];
  snippets: Omit<ISnippet, 'body'>[];
  projects: Omit<IProject, 'body'>[];
}): HomeContent {
  const categories = CATEGORY_DATA.map((category) => ({
    ...category,
    count: posts.filter((post) => post.category === category.link).length,
  })).filter((category) => category.count > 0);

  return {
    posts: sortByRecent(posts)
      .slice(0, HOME_POST_LIMIT)
      .map(({ index, title, plain_title, category, createdAt, description }) => ({
        index,
        title,
        plain_title,
        category,
        createdAt,
        description,
      })),
    postCount: posts.length,
    categories,
    snippets: sortByRecent(snippets)
      .slice(0, HOME_SNIPPET_LIMIT)
      .map(({ index, title, plainTitle, description, skills }) => ({
        index,
        title,
        plainTitle,
        description,
        skills,
      })),
    snippetCount: snippets.length,
    // `sortProjects` 는 받은 배열을 제자리에서 정렬하므로 복사해서 넘긴다
    projects: sortProjects([...projects])
      .slice(0, HOME_PROJECT_LIMIT)
      .map(({ index, title, plainTitle, theme, skills, thumbnail }) => ({
        index,
        title,
        plainTitle,
        theme,
        skills,
        thumbnail,
      })),
  };
}
