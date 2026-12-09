import { MemoryRouter } from 'react-router';

import { DEFAULT_THUMBNAIL } from '@/commons/config/site';

import HomePage from './HomePage';
import { type HomeContent } from '../model/homeContent';

import type { Meta, StoryObj } from '@storybook/react-vite';

const CONTENT: HomeContent = {
  posts: [
    {
      index: '1',
      title: 'useLens 파헤치기 : 강결합된 react-hook-form 구조를 Type-Safe하게 재사용하기',
      plain_title: 'useLens 파헤치기 : 강결합된 react-hook-form 구조를 Type-Safe하게 재사용하기',
      category: 'react',
      createdAt: '2026. 7. 6.',
      description:
        'React Hook Form 컴포넌트의 강결합 문제를 해결하고 타입‑안전하게 재사용할 수 있는 방법을 소개합니다.',
    },
    {
      index: '2',
      title: '내 컴포넌트가 갑자기 깨져 보여요 : SubPixel Rendering 이슈 해결하기',
      plain_title: '내 컴포넌트가 갑자기 깨져 보여요 : SubPixel Rendering 이슈 해결하기',
      category: 'frontend',
      createdAt: '2025. 6. 30.',
      description:
        '서브픽셀 렌더링 이슈로 인해 컴포넌트가 깨져 보이는 문제를 해결하는 방법을 다룹니다.',
    },
    {
      index: '3',
      title: '대용량 엑셀 파일을 브라우저에서 처리하기',
      plain_title: '대용량 엑셀 파일을 브라우저에서 처리하기',
      category: 'frontend',
      createdAt: '2024. 12. 12.',
      description:
        '대용량 엑셀 파일을 클라이언트 브라우저에서 처리하여 서버 부하를 줄이고 사용자 경험을 개선하는 방법을 소개합니다.',
    },
  ],
  postCount: 9,
  categories: [
    { name: 'Typescript', link: 'typescript', count: 1 },
    { name: 'Frontend', link: 'frontend', count: 3 },
    { name: 'React', link: 'react', count: 3 },
    { name: 'Next.js', link: 'nextjs', count: 1 },
    { name: 'Nginx', link: 'nginx', count: 1 },
  ],
  snippets: [
    {
      index: '1',
      title: 'createSafeContext',
      plainTitle: 'createSafeContext',
      description: 'React Context API를 안전하게 생성해주는 팩토리 함수입니다',
      skills: ['function'],
    },
    {
      index: '2',
      title: 'useConditionalEffect',
      plainTitle: 'useConditionalEffect',
      description: '의존성 및 조건 기반으로 useEffect 동작 여부를 결정하는 훅입니다',
      skills: ['hook'],
    },
    {
      index: '3',
      title: 'useDebounce',
      plainTitle: 'useDebounce',
      description: '특정 값에 디바운스를 적용하는 훅입니다',
      skills: ['hook'],
    },
  ],
  snippetCount: 6,
  projects: [
    {
      index: '1',
      title: '유클러버스',
      plainTitle: '유클러버스',
      theme: '교내 동아리 메타버스 플랫폼',
      skills: ['React', 'Recoil', 'Styled-Components', 'Typescript', 'Webpack', 'Lottie'],
      thumbnail: DEFAULT_THUMBNAIL,
    },
  ],
};

const meta = {
  title: 'pages/home/HomePage',
  component: HomePage,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (StoryChildren) => (
      <MemoryRouter initialEntries={['/']}>
        <StoryChildren />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof HomePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { content: CONTENT } };

/** 글과 스니펫, 프로젝트가 하나도 없다. 인사말만 그리고 빈 섹션은 제목까지 그리지 않는다 */
export const Empty: Story = {
  args: {
    content: {
      posts: [],
      postCount: 0,
      categories: [],
      snippets: [],
      snippetCount: 0,
      projects: [],
    },
  },
};
