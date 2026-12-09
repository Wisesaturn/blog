/** 개인정보처리방침의 시행일. 방침 내용을 바꾸면 함께 고친다 */
export const PRIVACY_EFFECTIVE_DATE = '2026. 12. 9.';

/** 방침의 「쿠키와 외부 서비스」 표 한 행 */
export interface PrivacyService {
  name: string;
  purpose: string;
  collects: string;
}

/**
 * 블로그가 쓰는 쿠키와 외부 서비스. 서비스를 붙이거나 떼면 이 목록을 함께 고친다.
 * 스크립트는 `app/ui/Document.tsx`, 댓글은 `features/comments`, 자체 쿠키는 테마와 조회수 중복 방지에 쓴다.
 */
export const PRIVACY_SERVICES: PrivacyService[] = [
  {
    name: '블로그 자체 쿠키',
    purpose: '화면 설정',
    collects: '밝은 화면과 어두운 화면 선택, 같은 글의 조회수가 여러 번 오르지 않게 하는 방문 표시',
  },
  {
    name: 'Google Analytics',
    purpose: '방문 통계',
    collects: '방문 기록과 기기 정보. 개인을 알아볼 수 없는 통계로 확인합니다',
  },
  {
    name: 'Vercel Analytics, Speed Insights',
    purpose: '방문 통계, 성능 측정',
    collects: '방문한 페이지와 성능 측정값',
  },
  {
    name: 'Google AdSense',
    purpose: '광고 게재',
    collects:
      'Google과 제휴 업체가 쿠키로 이 블로그와 다른 사이트의 방문 기록을 확인해 광고를 고릅니다',
  },
  {
    name: 'giscus (GitHub)',
    purpose: '댓글',
    collects:
      '댓글을 쓸 때만 GitHub 계정 이름과 프로필 사진이 표시되고, 내용은 GitHub Discussions에 저장됩니다',
  },
];
