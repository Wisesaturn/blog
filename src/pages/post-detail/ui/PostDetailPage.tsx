import { motion } from 'motion/react';
import { useParams } from 'react-router';

import { ArticleComments } from '@/features/comments';
import { LikeButton, useLike } from '@/features/like';
import { useContentStats } from '@/features/view-count';

import { type IPost } from '@/entities/post';

import { ANIMATE_FADE_UP_CONTAINER, ANIMATE_FADE_UP_ITEM } from '@/commons/config/animation';

import AdjacentPosts from './AdjacentPosts';
import ArticleBox from './ArticleBox';
import ArticleButtons from './ArticleButtons';
import AuthorCard from './AuthorCard';
import RelatedPosts from './RelatedPosts';
import { type PostNeighbors } from '../model/postNeighbors';

interface PostDetailPageProps {
  post: IPost;
  /** loader 가 고른 같은 카테고리 글과 앞뒤 글 */
  neighbors: PostNeighbors;
}

/* -------------------------------------------------------------------------------------------------
 * PostDetailPage
 * 글 상세. 본문, 좋아요, 목록·공유 버튼, 글쓴이와 다른 글 링크, 댓글을 그리고 조회수를 올린다.
 * -----------------------------------------------------------------------------------------------*/
export default function PostDetailPage({ post, neighbors }: PostDetailPageProps) {
  const { category = '', title = '' } = useParams();
  const { views } = useContentStats({ kind: 'post', key: `${category}/${title}` });
  // 버튼이 둘이라 훅은 한 번만 부르고 같은 값을 넘긴다. 따로 부르면 모으는 클릭 수가 따로 논다
  const { likes, like } = useLike({ kind: 'post', key: `${category}/${title}` });

  return (
    <motion.main
      initial="hidden"
      animate="show"
      variants={ANIMATE_FADE_UP_CONTAINER}
      className="layout min-h-screen"
    >
      <ArticleBox
        post={{ ...post, views }}
        likeSlot={<LikeButton likes={likes} onLike={like} />}
        animation={{ variants: ANIMATE_FADE_UP_ITEM }}
      />
      <motion.div variants={ANIMATE_FADE_UP_ITEM}>
        <LikeButton likes={likes} onLike={like} size="lg" />
      </motion.div>
      <ArticleButtons animation={{ variants: ANIMATE_FADE_UP_ITEM }} />
      <div className="flex max-w-[768px] flex-col gap-10 pb-10">
        <AuthorCard animation={{ variants: ANIMATE_FADE_UP_ITEM }} />
        <RelatedPosts posts={neighbors.related} animation={{ variants: ANIMATE_FADE_UP_ITEM }} />
        <AdjacentPosts
          previous={neighbors.previous}
          next={neighbors.next}
          animation={{ variants: ANIMATE_FADE_UP_ITEM }}
        />
      </div>
      <ArticleComments animation={{ variants: ANIMATE_FADE_UP_ITEM }} />
    </motion.main>
  );
}
