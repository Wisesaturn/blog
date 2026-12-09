import { motion } from 'motion/react';
import { Link } from 'react-router';

import { postStatKey } from '@/entities/post';

import { type PostLink } from '../model/postNeighbors';

interface RelatedPostsProps extends GlobalAnimation {
  posts: PostLink[];
}

/* -------------------------------------------------------------------------------------------------
 * RelatedPosts
 * 글 아래의 같은 카테고리 글 목록. 글이 없으면 제목까지 그리지 않는다.
 * -----------------------------------------------------------------------------------------------*/
export default function RelatedPosts({ posts, animation }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <motion.section variants={animation?.variants} className="flex flex-col gap-3">
      <h2 className="text-[1.375rem] max-md:text-xl">같은 카테고리의 다른 글</h2>
      <ul className="border-t border-black dark:border-gray-400">
        {posts.map((post) => (
          <li key={post.index} className="border-b border-gray-200 dark:border-gray-600">
            <Link
              to={`/posts/${postStatKey(post)}`}
              className="group flex flex-col gap-1 px-1 py-4"
            >
              <span className="flex flex-wrap gap-x-2.5 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold text-green-darker dark:text-green-brighter">
                  {post.category.toLocaleUpperCase()}
                </span>
                <span className="whitespace-nowrap">{post.createdAt}</span>
              </span>
              <h3 className="text-lg max-md:text-base font-semibold break-keep transition-colors duration-200 group-hover:text-green-darker dark:group-hover:text-green-brighter">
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
