import { motion } from 'motion/react';
import { Link } from 'react-router';

import profile from '@/commons/assets/profile.jpg';

/* -------------------------------------------------------------------------------------------------
 * AuthorCard
 * 글 아래의 글쓴이 카드. 사진과 이름, 한 줄 소개를 그리고 소개 페이지로 가는 링크를 둔다.
 * -----------------------------------------------------------------------------------------------*/
export default function AuthorCard({ animation }: GlobalAnimation) {
  return (
    <motion.section
      variants={animation?.variants}
      aria-label="글쓴이"
      className="flex flex-wrap items-center gap-5 p-5 layout-border layout-rounded"
    >
      <img
        className="size-[72px] shrink-0 rounded-full object-cover"
        src={profile}
        alt="송재한 프로필 사진"
        loading="lazy"
      />
      <div className="flex min-w-[200px] flex-1 flex-col">
        <span className="text-sm text-gray-500 dark:text-gray-400">글쓴이</span>
        <span className="text-lg font-bold">송재한</span>
        <p className="layout-text text-gray-600 dark:text-gray-300 break-keep">
          모두가 편할 수 있도록 개선하는 프론트엔드 개발자입니다.
        </p>
      </div>
      <Link
        to="/about"
        className="flex min-h-11 items-center px-4 font-medium layout-border layout-hover-pure layout-rounded max-md:text-sm"
      >
        소개 보기
      </Link>
    </motion.section>
  );
}
