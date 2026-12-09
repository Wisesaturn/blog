import { Link } from 'react-router';

interface SectionHeadingProps {
  title: string;
  /** 오른쪽에 두는 전체 보기 링크. 없으면 제목만 그린다 */
  more?: { to: string; label: string };
}

/* -------------------------------------------------------------------------------------------------
 * SectionHeading
 * 홈 섹션의 제목 줄. 제목과 전체 보기 링크를 양 끝에 둔다.
 * -----------------------------------------------------------------------------------------------*/
export default function SectionHeading({ title, more }: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <h2 className="text-[1.75rem] max-md:text-2xl tracking-tight">{title}</h2>
      {more && (
        <Link
          to={more.to}
          className="py-2 text-green-darker dark:text-green-brighter max-md:text-sm hover:underline"
        >
          {more.label} →
        </Link>
      )}
    </div>
  );
}
