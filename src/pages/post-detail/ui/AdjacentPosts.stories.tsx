import { MemoryRouter } from 'react-router';

import AdjacentPosts from './AdjacentPosts';
import AuthorCard from './AuthorCard';
import RelatedPosts from './RelatedPosts';
import { type PostLink } from '../model/postNeighbors';

import type { Meta, StoryObj } from '@storybook/react-vite';

const link = (title: string, category: string, createdAt: string): PostLink => ({
  index: title,
  title,
  plain_title: title,
  category,
  createdAt,
  description: `${title} 요약입니다.`,
});

const PREVIOUS = link('Hydration Error : Minified React Error 해결하기', 'nextjs', '2023. 11. 9.');
const NEXT = link(
  'Cannot GET phpMyAdmin.scripts.setup.php : Nginx에서 스팸 봇 차단하기',
  'nginx',
  '2024. 5. 7.',
);
const RELATED = [
  link('useLens 파헤치기', 'react', '2026. 7. 6.'),
  link('Loading Chunk Failed : 청크 로드 에러 해결하기', 'react', '2023. 9. 14.'),
];

const meta = {
  title: 'pages/post-detail/AdjacentPosts',
  component: AdjacentPosts,
  parameters: {
    layout: 'padded',
  },
  decorators: [
    (StoryChildren) => (
      <MemoryRouter initialEntries={['/']}>
        <StoryChildren />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof AdjacentPosts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Both: Story = { args: { previous: PREVIOUS, next: NEXT } };

/** 가장 오래된 글이다. 다음 글만 있고 오른쪽 칸에 그대로 둔다 */
export const NextOnly: Story = { args: { previous: null, next: NEXT } };

/** 최신 글이다. 이전 글만 왼쪽 칸에 둔다 */
export const PreviousOnly: Story = { args: { previous: PREVIOUS, next: null } };

/** 글 상세 아래에 놓이는 순서대로 세 영역을 함께 그린다 */
export const WithAuthorAndRelated: Story = {
  args: { previous: PREVIOUS, next: NEXT },
  render: (args) => (
    <div className="flex max-w-[768px] flex-col gap-10">
      <AuthorCard />
      <RelatedPosts posts={RELATED} />
      <AdjacentPosts {...args} />
    </div>
  ),
};
