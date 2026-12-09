import { motion } from 'motion/react';

import { ANIMATE_FADE_UP_CONTAINER, ANIMATE_FADE_UP_ITEM } from '@/commons/config/animation';
import Title from '@/commons/ui/Title';

import { PRIVACY_EFFECTIVE_DATE, PRIVACY_SERVICES } from '../config/privacy';

const SECTION_CLASS = 'flex flex-col gap-3';
const HEADING_CLASS = 'text-[1.375rem] max-md:text-xl';
const TEXT_CLASS = 'text-gray-600 dark:text-gray-300 max-md:text-sm break-keep';
const CELL_CLASS = 'border-b border-gray-200 dark:border-gray-600 px-3.5 py-3 text-left align-top';

/* -------------------------------------------------------------------------------------------------
 * PrivacyPage
 * 개인정보처리방침. 자동으로 수집되는 정보와 쿠키를 쓰는 서비스, 끄는 방법, 문의처를 적는다.
 * 표는 좁은 화면에서 가로로 스크롤한다.
 * -----------------------------------------------------------------------------------------------*/
export default function PrivacyPage() {
  return (
    <motion.main
      initial="hidden"
      animate="show"
      variants={ANIMATE_FADE_UP_CONTAINER}
      className="layout min-h-screen"
    >
      <Title animation={{ variants: ANIMATE_FADE_UP_ITEM }} title="개인정보처리방침" />
      <motion.div
        variants={ANIMATE_FADE_UP_ITEM}
        className="flex max-w-[768px] flex-col gap-10 pt-2 pb-10"
      >
        <div className="flex flex-col gap-2">
          <p className="text-gray-500 dark:text-gray-400 max-md:text-sm">
            시행일 {PRIVACY_EFFECTIVE_DATE}
          </p>
          <p className={TEXT_CLASS}>
            사툰사툰(jaehan.blog)은 회원 가입을 받지 않고, 이름이나 연락처를 직접 입력받지 않습니다.
            방문 통계와 광고를 위해 아래 정보가 자동으로 수집됩니다.
          </p>
        </div>

        <section className={SECTION_CLASS}>
          <h2 className={HEADING_CLASS}>1. 자동으로 수집되는 정보</h2>
          <ul className={`list-disc pl-5 ${TEXT_CLASS}`}>
            <li>
              <b className="text-black dark:text-white">방문 기록</b>: 방문한 페이지 주소, 머문
              시간, 유입 경로
            </li>
            <li>
              <b className="text-black dark:text-white">기기 정보</b>: 브라우저와 운영체제 종류,
              화면 크기, 대략적인 접속 지역
            </li>
            <li>
              <b className="text-black dark:text-white">성능 측정값</b>: 페이지를 불러오는 데 걸린
              시간
            </li>
          </ul>
        </section>

        <section className={SECTION_CLASS}>
          <h2 className={HEADING_CLASS}>2. 쿠키와 외부 서비스</h2>
          <div className="overflow-x-auto border-t border-black dark:border-gray-400">
            <table className="w-full min-w-[560px] border-collapse text-[0.9375rem] max-md:text-sm">
              <thead>
                <tr>
                  <th scope="col" className={`${CELL_CLASS} w-[170px]`}>
                    서비스
                  </th>
                  <th scope="col" className={`${CELL_CLASS} w-[150px]`}>
                    용도
                  </th>
                  <th scope="col" className={CELL_CLASS}>
                    수집하는 것
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-600 dark:text-gray-300">
                {PRIVACY_SERVICES.map((service) => (
                  <tr key={service.name}>
                    <th
                      scope="row"
                      className={`${CELL_CLASS} font-semibold text-black dark:text-white`}
                    >
                      {service.name}
                    </th>
                    <td className={CELL_CLASS}>{service.purpose}</td>
                    <td className={`${CELL_CLASS} break-keep`}>{service.collects}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={SECTION_CLASS}>
          <h2 className={HEADING_CLASS}>3. 쿠키와 맞춤 광고 끄기</h2>
          <p className={TEXT_CLASS}>
            Google의{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noreferrer"
              className="text-green-darker dark:text-green-brighter underline"
            >
              광고 설정
            </a>
            에서 맞춤 광고를 끌 수 있습니다. 브라우저 설정에서 쿠키를 지우거나 막아도 글은 그대로
            읽을 수 있습니다. 쿠키를 막으면 화면 설정이 방문할 때마다 처음 상태로 돌아갑니다.
          </p>
        </section>

        <section className={SECTION_CLASS}>
          <h2 className={HEADING_CLASS}>4. 보관과 제공</h2>
          <p className={TEXT_CLASS}>
            수집된 정보는 위 표의 서비스가 각자의 방침에 따라 보관합니다. 블로그 운영자는 이 정보를
            다른 곳에 팔거나 넘기지 않습니다.
          </p>
        </section>

        <section className={SECTION_CLASS}>
          <h2 className={HEADING_CLASS}>5. 문의</h2>
          <p className={TEXT_CLASS}>
            개인정보와 관련한 문의는 화면 아래 이메일 아이콘으로 보내 주세요. 방침이 바뀌면 이
            페이지의 시행일을 고쳐 알립니다.
          </p>
        </section>
      </motion.div>
    </motion.main>
  );
}
