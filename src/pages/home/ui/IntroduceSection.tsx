import { motion } from 'motion/react';
import { Link } from 'react-router';

import { ANIMATE_FADE_UP_ITEM } from '@/commons/config/animation';

/* -------------------------------------------------------------------------------------------------
 * IntroduceSection
 * 홈 맨 위의 인사말. 한 줄 소개와 글 목록, 소개 페이지로 가는 링크를 둔다.
 * -----------------------------------------------------------------------------------------------*/
export default function IntroduceSection() {
  return (
    <motion.section variants={ANIMATE_FADE_UP_ITEM} className="pt-14 md:pt-24 break-keep">
      <p className="text-gray-500 dark:text-gray-400 max-md:text-sm">사툰사툰</p>
      <h1 className="text-[1.75rem] md:text-[3.25rem] font-normal leading-tight tracking-tight">
        안녕하세요!
        <br />
        프론트엔드 개발자 <b>송재한</b>입니다
      </h1>
      <p className="pt-4 text-gray-600 dark:text-gray-300 md:text-lg">
        모두가 편할 수 있도록 개선하는 프론트엔드 개발자입니다.
      </p>
      <div className="flex flex-wrap gap-3 pt-6">
        <Link
          to="/posts"
          className="flex min-h-11 items-center px-5 layout-rounded bg-green-darker text-white font-medium transition-colors duration-200 hover:bg-green-dark"
        >
          글 보러 가기
        </Link>
        <Link
          to="/about"
          className="flex min-h-11 items-center px-5 layout-rounded layout-border layout-hover-pure font-medium"
        >
          소개 보기
        </Link>
      </div>
    </motion.section>
  );
}
