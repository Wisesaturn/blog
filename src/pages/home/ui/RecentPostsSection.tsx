import { motion } from 'motion/react';
import { Link } from 'react-router';

import { postStatKey } from '@/entities/post';

import { ANIMATE_FADE_UP_ITEM } from '@/commons/config/animation';

import SectionHeading from './SectionHeading';
import { type HomePost } from '../model/homeContent';

interface RecentPostsSectionProps {
  posts: HomePost[];
  postCount: number;
}

/* -------------------------------------------------------------------------------------------------
 * RecentPostsSection
 * 홈의 최근 글 목록. 카테고리, 작성일, 제목, 요약을 한 줄씩 그리고 전체 목록으로 가는 링크를 둔다.
 * -----------------------------------------------------------------------------------------------*/
export default function RecentPostsSection({ posts, postCount }: RecentPostsSectionProps) {
  return (
    <motion.section variants={ANIMATE_FADE_UP_ITEM} className="flex flex-col gap-2">
      <SectionHeading
        title="최근 글"
        more={{ to: '/posts', label: `전체 글 ${postCount}개 보기` }}
      />
      <ul className="border-t border-black dark:border-gray-400">
        {posts.map((post) => (
          <li key={post.index} className="border-b border-gray-200 dark:border-gray-600">
            {/* 상세 URL 은 통계 키와 같은 계산(카테고리/공백을 - 로 바꾼 제목)으로 만든다 */}
            <Link
              to={`/posts/${postStatKey(post)}`}
              className="group flex flex-col gap-1 px-1 py-5"
            >
              <span className="flex flex-wrap gap-x-2.5 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold text-green-darker dark:text-green-brighter">
                  {post.category.toLocaleUpperCase()}
                </span>
                <span className="whitespace-nowrap">{post.createdAt}</span>
              </span>
              <h3 className="text-xl max-md:text-lg font-semibold break-keep transition-colors duration-200 group-hover:text-green-darker dark:group-hover:text-green-brighter">
                {post.title}
              </h3>
              <p className="layout-text text-gray-600 dark:text-gray-300 break-keep">
                {post.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
