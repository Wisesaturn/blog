import { motion } from 'motion/react';
import { Link } from 'react-router';

import { postStatKey } from '@/entities/post';

import { type PostLink } from '../model/postNeighbors';

interface AdjacentPostsProps extends GlobalAnimation {
  /** 작성일이 바로 앞인 글. 없으면 왼쪽 칸을 비운다 */
  previous: PostLink | null;
  /** 작성일이 바로 뒤인 글. 없으면 오른쪽 칸을 비운다 */
  next: PostLink | null;
}

const CARD_CLASS = 'flex flex-col gap-1 p-4 layout-border layout-hover layout-rounded';
const LABEL_CLASS = 'text-sm text-gray-500 dark:text-gray-400';
const TITLE_CLASS = 'font-semibold break-keep max-md:text-sm';

/* -------------------------------------------------------------------------------------------------
 * AdjacentPosts
 * 글 아래의 이전 글과 다음 글 링크. 이전 글은 왼쪽, 다음 글은 오른쪽 칸에 둔다.
 * 한쪽이 없어도 남은 글이 제 칸에 있도록 2열 그리드로 그리고, 둘 다 없으면 그리지 않는다.
 * -----------------------------------------------------------------------------------------------*/
export default function AdjacentPosts({ previous, next, animation }: AdjacentPostsProps) {
  if (!previous && !next) return null;

  return (
    <motion.nav
      variants={animation?.variants}
      aria-label="이전 글과 다음 글"
      className="grid grid-cols-2 max-md:grid-cols-1 gap-4"
    >
      {previous && (
        <Link to={`/posts/${postStatKey(previous)}`} className={`${CARD_CLASS} md:col-start-1`}>
          <span className={LABEL_CLASS}>← 이전 글</span>
          <span className={TITLE_CLASS}>{previous.title}</span>
        </Link>
      )}
      {next && (
        <Link
          to={`/posts/${postStatKey(next)}`}
          className={`${CARD_CLASS} md:col-start-2 md:text-right`}
        >
          <span className={LABEL_CLASS}>다음 글 →</span>
          <span className={TITLE_CLASS}>{next.title}</span>
        </Link>
      )}
    </motion.nav>
  );
}
