import { type PostLink, type PostNeighbors } from '@/pages/post-detail';

import { parseCreatedAt } from '@/features/post-filter';

import { type IPost } from '@/entities/post';

/** 글 상세 아래에 보여 주는 같은 카테고리 글 수 */
export const RELATED_POST_LIMIT = 3;

type PostRow = Omit<IPost, 'body'>;

/**
 * @description 목록 행에서 링크에 쓰는 필드만 남긴다
 * @param post 목록의 글 행
 * @returns 링크 하나에 필요한 값
 */
function toPostLink({
  index,
  title,
  plain_title,
  category,
  createdAt,
  description,
}: PostRow): PostLink {
  return { index, title, plain_title, category, createdAt, description };
}

/**
 * @description 지금 글의 같은 카테고리 글과 작성일 기준 앞뒤 글을 고른다
 *
 * 앞뒤 글은 카테고리와 상관없이 전체 글을 `createdAt` 순으로 놓고 고른다. 작성일이 같으면 `plain_title` 순이다.
 * 지금 글이 목록에 없으면(목록을 읽은 뒤 발행된 글 등) 앞뒤 글은 `null` 이고 같은 카테고리 글만 돌려준다.
 * @param params.posts 전체 글 목록. 순서는 상관없고 바꾸지 않는다
 * @param params.current 지금 보는 글의 카테고리와 `plain_title`
 * @param params.relatedLimit 같은 카테고리 글을 몇 개까지 고를지
 * @returns 같은 카테고리의 다른 글(최신순), 이전 글, 다음 글
 */
export default function getPostNeighbors({
  posts,
  current,
  relatedLimit = RELATED_POST_LIMIT,
}: {
  posts: PostRow[];
  current: Pick<IPost, 'category' | 'plain_title'>;
  relatedLimit?: number;
}): PostNeighbors {
  const isCurrent = (post: PostRow) =>
    post.category === current.category && post.plain_title === current.plain_title;

  const oldestFirst = [...posts].sort((a, b) => {
    const diff = parseCreatedAt(a.createdAt).getTime() - parseCreatedAt(b.createdAt).getTime();
    // 작성일을 읽지 못하면 diff 가 NaN 이다. 그때도 순서가 흔들리지 않게 제목으로 정한다
    return diff || a.plain_title.localeCompare(b.plain_title);
  });

  const currentAt = oldestFirst.findIndex(isCurrent);
  const previous = currentAt > 0 ? oldestFirst[currentAt - 1] : undefined;
  const next = currentAt >= 0 ? oldestFirst[currentAt + 1] : undefined;

  const related = oldestFirst
    .filter((post) => post.category === current.category && !isCurrent(post))
    .reverse()
    .slice(0, relatedLimit);

  return {
    related: related.map(toPostLink),
    previous: previous ? toPostLink(previous) : null,
    next: next ? toPostLink(next) : null,
  };
}
