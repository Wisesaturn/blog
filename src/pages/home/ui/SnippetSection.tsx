import { motion } from 'motion/react';
import { Link } from 'react-router';

import { snippetStatKey } from '@/entities/snippet';

import { ANIMATE_FADE_UP_ITEM } from '@/commons/config/animation';
import Badge from '@/commons/ui/Badge';

import SectionHeading from './SectionHeading';
import { type HomeSnippet } from '../model/homeContent';

interface SnippetSectionProps {
  snippets: HomeSnippet[];
  snippetCount: number;
}

/* -------------------------------------------------------------------------------------------------
 * SnippetSection
 * 홈의 스니펫 카드. 제목, 설명, 종류를 그리고 전체 목록으로 가는 링크를 둔다.
 * -----------------------------------------------------------------------------------------------*/
export default function SnippetSection({ snippets, snippetCount }: SnippetSectionProps) {
  return (
    <motion.section variants={ANIMATE_FADE_UP_ITEM} className="flex flex-col gap-4">
      <SectionHeading
        title="스니펫"
        more={{ to: '/snippets', label: `스니펫 ${snippetCount}개 보기` }}
      />
      <ul className="grid grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-4">
        {snippets.map((snippet) => (
          <li key={snippet.index}>
            {/* 상세 URL 은 통계 키와 같은 계산(공백을 - 로 바꾼 제목)으로 만든다 */}
            <Link
              to={`/snippets/${snippetStatKey(snippet)}`}
              className="flex h-full flex-col gap-2 p-4 layout-border layout-hover layout-rounded"
            >
              <h3 className="font-mono text-lg max-md:text-base font-semibold break-all">
                {snippet.title}
              </h3>
              <p className="layout-text text-gray-600 dark:text-gray-300 break-keep">
                {snippet.description}
              </p>
              <span className="mt-auto flex flex-wrap gap-1 pt-1">
                {snippet.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
