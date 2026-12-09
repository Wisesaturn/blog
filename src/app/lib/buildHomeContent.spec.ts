/**
 * `buildHomeContent` 는 전체 글, 스니펫, 프로젝트 목록에서 홈에 그릴 것만 고른다.
 *
 * 홈은 prerender 로 굽는다. 정렬이나 개수가 틀려도 에러 없이 옛 글이 "최근 글" 로 보이거나
 * 카테고리 글 수가 실제와 달라지고, 다음 빌드까지 그대로 남는다.
 */
import { describe, expect, it } from 'vitest';

import { type IPost } from '@/entities/post';
import { type IProject } from '@/entities/project';
import { type ISnippet } from '@/entities/snippet';

import buildHomeContent, {
  HOME_POST_LIMIT,
  HOME_PROJECT_LIMIT,
  HOME_SNIPPET_LIMIT,
} from './buildHomeContent';

const post = (overrides: Partial<Omit<IPost, 'body'>>): Omit<IPost, 'body'> => ({
  index: overrides.plain_title ?? 'index',
  title: overrides.plain_title ?? '제목',
  plain_title: '제목',
  category: 'react',
  description: '요약',
  tags: ['tag'],
  thumbnail: 'thumbnail.png',
  createdAt: '2024. 1. 1.',
  last_editedAt: '2024. 1. 1.',
  lastmod: '2024-01-01',
  ...overrides,
});

const snippet = (overrides: Partial<Omit<ISnippet, 'body'>>): Omit<ISnippet, 'body'> => ({
  index: overrides.plainTitle ?? 'index',
  title: overrides.plainTitle ?? 'useSnippet',
  plainTitle: 'useSnippet',
  description: '설명',
  skills: ['hook'],
  createdAt: '2024. 1. 1.',
  lastEditedAt: '2024. 1. 1.',
  lastmod: '2024-01-01',
  ...overrides,
});

const project = (overrides: Partial<Omit<IProject, 'body'>>): Omit<IProject, 'body'> => ({
  index: overrides.plainTitle ?? 'index',
  title: overrides.plainTitle ?? '프로젝트',
  plainTitle: '프로젝트',
  theme: '주제',
  description: '설명',
  category: 'team',
  skills: ['React'],
  role: ['frontend'],
  thumbnail: 'thumbnail.png',
  date: { start: '2023-01-01', end: '2023-02-01' },
  createdAt: '2024. 1. 1.',
  lastEditedAt: '2024. 1. 1.',
  lastmod: '2024-01-01',
  ...overrides,
});

const EMPTY = { posts: [], snippets: [], projects: [] };

describe('buildHomeContent 는 최근 글을 작성일 최신순으로 고른다', () => {
  const posts = [
    post({ plain_title: '2023 글', createdAt: '2023. 6. 27.' }),
    post({ plain_title: '2026 글', createdAt: '2026. 7. 6.' }),
    post({ plain_title: '2024 글', createdAt: '2024. 12. 12.' }),
  ];

  it('넣은 순서와 상관없이 최신 글이 앞에 온다', () => {
    const content = buildHomeContent({ ...EMPTY, posts });

    expect(content.posts.map((item) => item.plain_title)).toEqual([
      '2026 글',
      '2024 글',
      '2023 글',
    ]);
  });

  /**
   * 다시 발행하면 `lastmod` 가 한꺼번에 바뀐다. `lastmod` 로 정렬하면 옛 글이 "최근 글" 로 올라온다.
   */
  it('lastmod 가 더 최근이어도 createdAt 이 오래된 글은 뒤에 둔다', () => {
    const content = buildHomeContent({
      ...EMPTY,
      posts: [
        post({ plain_title: '옛 글', createdAt: '2023. 1. 1.', lastmod: '2026-09-01' }),
        post({ plain_title: '새 글', createdAt: '2025. 1. 1.', lastmod: '2025-01-01' }),
      ],
    });

    expect(content.posts.map((item) => item.plain_title)).toEqual(['새 글', '옛 글']);
  });

  it('작성일을 읽지 못한 글은 맨 뒤에 둔다', () => {
    const content = buildHomeContent({
      ...EMPTY,
      posts: [post({ plain_title: '날짜 없음', createdAt: '' }), ...posts],
    });

    expect(content.posts.at(-1)?.plain_title).toBe('날짜 없음');
  });

  it(`${HOME_POST_LIMIT}개까지만 남기고 전체 글 수는 따로 돌려준다`, () => {
    const many = Array.from({ length: HOME_POST_LIMIT + 3 }, (_, i) =>
      post({ plain_title: `글 ${i}`, createdAt: `2024. 1. ${i + 1}.` }),
    );

    const content = buildHomeContent({ ...EMPTY, posts: many });

    expect(content.posts).toHaveLength(HOME_POST_LIMIT);
    expect(content.postCount).toBe(HOME_POST_LIMIT + 3);
  });

  it('홈에서 쓰지 않는 필드(tags, thumbnail, lastmod)는 넘기지 않고 받은 배열은 바꾸지 않는다', () => {
    const before = posts.map((item) => item.plain_title);

    const content = buildHomeContent({ ...EMPTY, posts });

    expect(Object.keys(content.posts[0]).sort()).toEqual(
      ['category', 'createdAt', 'description', 'index', 'plain_title', 'title'].sort(),
    );
    expect(posts.map((item) => item.plain_title)).toEqual(before);
  });
});

describe('buildHomeContent 는 글이 있는 카테고리와 그 글 수를 센다', () => {
  it('카테고리별 글 수를 세고 글이 없는 카테고리는 뺀다', () => {
    const content = buildHomeContent({
      ...EMPTY,
      posts: [
        post({ plain_title: 'a', category: 'react' }),
        post({ plain_title: 'b', category: 'react' }),
        post({ plain_title: 'c', category: 'nginx' }),
      ],
    });

    expect(content.categories).toEqual([
      { name: 'React', link: 'react', count: 2 },
      { name: 'Nginx', link: 'nginx', count: 1 },
    ]);
  });
});

describe('buildHomeContent 는 스니펫과 프로젝트를 정해진 수만큼 고른다', () => {
  it(`스니펫은 작성일 최신순으로 ${HOME_SNIPPET_LIMIT}개까지 남긴다`, () => {
    const snippets = Array.from({ length: HOME_SNIPPET_LIMIT + 2 }, (_, i) =>
      snippet({ plainTitle: `use${i}`, createdAt: `2024. 1. ${i + 1}.` }),
    );

    const content = buildHomeContent({ ...EMPTY, snippets });

    expect(content.snippets.map((item) => item.plainTitle)).toEqual(['use4', 'use3', 'use2']);
    expect(content.snippetCount).toBe(HOME_SNIPPET_LIMIT + 2);
  });

  it(`프로젝트는 시작일이 최근인 순으로 ${HOME_PROJECT_LIMIT}개까지 남기고 받은 배열은 바꾸지 않는다`, () => {
    const projects = [
      project({ plainTitle: '2021', date: { start: '2021-01-01', end: '2021-02-01' } }),
      project({ plainTitle: '2023', date: { start: '2023-01-01', end: '2023-02-01' } }),
      project({ plainTitle: '2022', date: { start: '2022-01-01', end: '2022-02-01' } }),
    ];

    const content = buildHomeContent({ ...EMPTY, projects });

    expect(content.projects.map((item) => item.plainTitle)).toEqual(['2023', '2022']);
    expect(projects.map((item) => item.plainTitle)).toEqual(['2021', '2023', '2022']);
  });

  it('목록이 모두 비어 있으면 빈 묶음을 돌려준다', () => {
    expect(buildHomeContent(EMPTY)).toEqual({
      posts: [],
      postCount: 0,
      categories: [],
      snippets: [],
      snippetCount: 0,
      projects: [],
    });
  });
});
