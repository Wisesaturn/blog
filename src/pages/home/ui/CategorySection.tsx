import { motion } from 'motion/react';
import { Link } from 'react-router';

import { ANIMATE_FADE_UP_ITEM } from '@/commons/config/animation';

import SectionHeading from './SectionHeading';
import { type HomeCategory } from '../model/homeContent';

interface CategorySectionProps {
  categories: HomeCategory[];
}

/* -------------------------------------------------------------------------------------------------
 * CategorySection
 * 홈의 카테고리 링크. 글 수를 함께 보여 주고 그 카테고리로 거른 글 목록으로 보낸다.
 * -----------------------------------------------------------------------------------------------*/
export default function CategorySection({ categories }: CategorySectionProps) {
  return (
    <motion.section variants={ANIMATE_FADE_UP_ITEM} className="flex flex-col gap-4">
      <SectionHeading title="카테고리" />
      <ul className="flex flex-wrap gap-2.5">
        {categories.map((category) => (
          <li key={category.link}>
            <Link
              to={`/posts?category=${category.link}`}
              className="flex min-h-11 items-center gap-2 rounded-full px-4 layout-border layout-hover"
            >
              <span>{category.name}</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                <span className="sr-only">글 </span>
                {category.count}
                <span className="sr-only">개</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
