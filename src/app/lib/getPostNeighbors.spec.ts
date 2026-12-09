/**
 * `getPostNeighbors` 는 글 상세 아래의 "같은 카테고리의 다른 글" 과 "이전 글", "다음 글" 을 고른다.
 *
 * 잘못 골라도 화면은 멀쩡하고 링크만 틀린다. 지금 글이 자기 자신으로 링크되거나, 앞뒤가 뒤집히거나,
 * 가장 오래된 글에 이전 글이 생기는 식이다. 상세는 prerender 로 굽기 때문에 한 번 틀리면 다음 빌드까지 남는다.
 */
import { describe, expect, it } from 'vitest';

import { type IPost } from '@/entities/post';

import getPostNeighbors from './getPostNeighbors';

type PostRow = Omit<IPost, 'body'>;

const post = (overrides: Partial<PostRow>): PostRow => ({
  index: overrides.plain_title ?? 'index',
  title: overrides.plain_title ?? '제목',
  plain_title: '제목',
  category: 'react',
  description: '요약',
  tags: [],
  thumbnail: '',
  createdAt: '2024. 1. 1.',
  last_editedAt: '2024. 1. 1.',
  lastmod: '2024-01-01',
  ...overrides,
});

// 일부러 작성일 순서와 다르게 섞어 둔다
const POSTS: PostRow[] = [
  post({ plain_title: '셋째', category: 'react', createdAt: '2024. 2. 13.' }),
  post({ plain_title: '첫째', category: 'typescript', createdAt: '2023. 6. 27.' }),
  post({ plain_title: '다섯째', category: 'react', createdAt: '2026. 7. 6.' }),
  post({ plain_title: '둘째', category: 'react', createdAt: '2023. 9. 14.' }),
  post({ plain_title: '넷째', category: 'nginx', createdAt: '2024. 5. 7.' }),
];

const titles = (posts: { plain_title: string }[]) => posts.map((item) => item.plain_title);

describe('getPostNeighbors 는 전체 글을 작성일 순으로 놓고 지금 글의 앞뒤 글을 고른다', () => {
  it('카테고리가 달라도 작성일이 바로 앞뒤인 글을 고른다', () => {
    const { previous, next } = getPostNeighbors({
      posts: POSTS,
      current: { category: 'react', plain_title: '셋째' },
    });

    expect(previous?.plain_title).toBe('둘째');
    expect(next?.plain_title).toBe('넷째');
  });

  it('가장 오래된 글에는 이전 글이 없다', () => {
    const { previous, next } = getPostNeighbors({
      posts: POSTS,
      current: { category: 'typescript', plain_title: '첫째' },
    });

    expect(previous).toBeNull();
    expect(next?.plain_title).toBe('둘째');
  });

  it('최신 글에는 다음 글이 없다', () => {
    const { previous, next } = getPostNeighbors({
      posts: POSTS,
      current: { category: 'react', plain_title: '다섯째' },
    });

    expect(previous?.plain_title).toBe('넷째');
    expect(next).toBeNull();
  });

  it('작성일이 같으면 plain_title 순으로 앞뒤를 정한다', () => {
    const sameDay = [
      post({ plain_title: '나', createdAt: '2024. 1. 1.' }),
      post({ plain_title: '가', createdAt: '2024. 1. 1.' }),
      post({ plain_title: '다', createdAt: '2024. 1. 1.' }),
    ];

    const { previous, next } = getPostNeighbors({
      posts: sameDay,
      current: { category: 'react', plain_title: '나' },
    });

    expect(previous?.plain_title).toBe('가');
    expect(next?.plain_title).toBe('다');
  });

  /**
   * 목록을 읽은 뒤에 발행된 글은 목록에 없다. 이때 맨 앞 글을 다음 글로 잘못 고르지 않는지 본다.
   * `findIndex` 가 -1 을 돌려주면 `-1 + 1` 이 0 이 되어 가장 오래된 글이 다음 글로 나올 수 있다.
   */
  it('지금 글이 목록에 없으면 앞뒤 글을 고르지 않는다', () => {
    const { previous, next, related } = getPostNeighbors({
      posts: POSTS,
      current: { category: 'react', plain_title: '목록에 없는 글' },
    });

    expect(previous).toBeNull();
    expect(next).toBeNull();
    expect(titles(related)).toEqual(['다섯째', '셋째', '둘째']);
  });
});

describe('getPostNeighbors 는 같은 카테고리의 다른 글을 최신순으로 고른다', () => {
  it('지금 글은 빼고 같은 카테고리 글만 돌려준다', () => {
    const { related } = getPostNeighbors({
      posts: POSTS,
      current: { category: 'react', plain_title: '셋째' },
    });

    expect(titles(related)).toEqual(['다섯째', '둘째']);
  });

  it('같은 카테고리에 다른 글이 없으면 빈 배열이다', () => {
    const { related } = getPostNeighbors({
      posts: POSTS,
      current: { category: 'nginx', plain_title: '넷째' },
    });

    expect(related).toEqual([]);
  });

  it('relatedLimit 보다 많으면 최신 글부터 그 수만큼만 남긴다', () => {
    const { related } = getPostNeighbors({
      posts: POSTS,
      current: { category: 'react', plain_title: '둘째' },
      relatedLimit: 1,
    });

    expect(titles(related)).toEqual(['다섯째']);
  });

  it('제목이 같아도 카테고리가 다르면 다른 글로 본다', () => {
    const sameTitle = [
      post({ index: 'a', plain_title: '같은 제목', category: 'react', createdAt: '2024. 1. 1.' }),
      post({ index: 'b', plain_title: '같은 제목', category: 'nextjs', createdAt: '2024. 1. 2.' }),
    ];

    const { next, related } = getPostNeighbors({
      posts: sameTitle,
      current: { category: 'react', plain_title: '같은 제목' },
    });

    expect(next?.category).toBe('nextjs');
    expect(related).toEqual([]);
  });

  it('링크에 쓰는 필드만 남기고 받은 배열은 바꾸지 않는다', () => {
    const before = titles(POSTS);

    const { related } = getPostNeighbors({
      posts: POSTS,
      current: { category: 'react', plain_title: '셋째' },
    });

    expect(Object.keys(related[0]).sort()).toEqual(
      ['category', 'createdAt', 'description', 'index', 'plain_title', 'title'].sort(),
    );
    expect(titles(POSTS)).toEqual(before);
  });
});
