import { Link } from 'react-router';

import { APP_VERSION, RELEASE_URL } from '@/commons/config/site';

import Contact from './Contact';

const FOOTER_LINK_CLASS =
  'py-2 text-gray-500 transition-colors hover:text-black dark:text-gray-200 dark:hover:text-white';

/* -------------------------------------------------------------------------------------------------
 * Copyright
 * 푸터. 화면 폭과 상관없이 세 줄로 그린다: 사이트 안내 링크, 연락처 아이콘, 저작권 표기.
 * -----------------------------------------------------------------------------------------------*/
export default function Copyright() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-xs md:text-sm flex justify-center flex-col items-center bg-gray-100 dark:bg-[#191919] mt-10 py-6 gap-1">
      {/* 모바일 하단 내비게이션용 여백(아래 div)을 빼고 배치하려고 내용만 감싼 기준 상자 */}
      <div className="relative flex w-full flex-col items-center gap-1">
        <nav aria-label="사이트 안내" className="flex gap-5">
          <Link to="/about" className={FOOTER_LINK_CLASS}>
            소개
          </Link>
          <Link to="/privacy" className={FOOTER_LINK_CLASS}>
            개인정보처리방침
          </Link>
        </nav>
        <Contact />
        <span className="text-gray-400 dark:text-gray-200">
          © 2023-{currentYear} Copyright{' '}
          <span className="text-gray-500 dark:text-white">사툰사툰</span>, based on{' '}
          <span className="text-gray-500 dark:text-white">React Router</span>
        </span>
        {/* 모바일은 Copyright 줄이 화면 폭을 거의 다 써서, 겹치지 않는 첫째 줄 높이에 둔다 */}
        <a
          href={`${RELEASE_URL}/tag/v${APP_VERSION}`}
          target="_blank"
          rel="noreferrer"
          aria-label={`버전 ${APP_VERSION} 릴리즈 노트`}
          className="absolute left-4 top-3 md:left-6 md:top-auto md:bottom-0.5 text-[10px] md:text-xs tracking-[0.12em] text-gray-300 transition-colors hover:text-gray-500 dark:text-gray-600 dark:hover:text-gray-300"
        >
          v{APP_VERSION}
        </a>
      </div>
      <div className="max-md:min-h-[44px] ios-notch-margin-bottom hidden max-md:block" />
    </footer>
  );
}
