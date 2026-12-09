import { type IPost } from '@/entities/post';
import { type IProject } from '@/entities/project';
import { type ISnippet } from '@/entities/snippet';

import { type ICategory } from '@/commons/types/category';

/** 홈의 최근 글 한 줄. 목록 행에서 링크와 요약에 쓰는 필드만 고른다 */
export type HomePost = Pick<
  IPost,
  'index' | 'title' | 'plain_title' | 'category' | 'createdAt' | 'description'
>;

/** 홈의 카테고리 링크. `count` 는 그 카테고리의 글 수다 */
export interface HomeCategory extends ICategory {
  count: number;
}

/** 홈의 스니펫 카드 */
export type HomeSnippet = Pick<
  ISnippet,
  'index' | 'title' | 'plainTitle' | 'description' | 'skills'
>;

/** 홈의 프로젝트 카드 */
export type HomeProject = Pick<
  IProject,
  'index' | 'title' | 'plainTitle' | 'theme' | 'skills' | 'thumbnail'
>;

/** 홈 loader 가 만들어 `HomePage` 에 넘기는 값. 조회수와 좋아요는 넣지 않는다 */
export interface HomeContent {
  posts: HomePost[];
  /** 전체 글 수. "전체 글 N개 보기" 에 쓴다 */
  postCount: number;
  categories: HomeCategory[];
  snippets: HomeSnippet[];
  /** 전체 스니펫 수. "스니펫 N개 보기" 에 쓴다 */
  snippetCount: number;
  projects: HomeProject[];
}
