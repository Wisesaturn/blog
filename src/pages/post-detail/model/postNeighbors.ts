import { type IPost } from '@/entities/post';

/** 글 상세 아래에서 다른 글로 가는 링크 하나 */
export type PostLink = Pick<
  IPost,
  'index' | 'title' | 'plain_title' | 'category' | 'createdAt' | 'description'
>;

/** 글 상세 loader 가 골라 `PostDetailPage` 에 넘기는 주변 글 */
export interface PostNeighbors {
  /** 같은 카테고리의 다른 글. 최신순이고 없으면 빈 배열이다 */
  related: PostLink[];
  /** 작성일이 바로 앞인 글. 가장 오래된 글이면 `null` */
  previous: PostLink | null;
  /** 작성일이 바로 뒤인 글. 최신 글이면 `null` */
  next: PostLink | null;
}
