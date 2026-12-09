import { MemoryRouter } from 'react-router';

import IntroduceSection from './IntroduceSection';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'features/home/section/Introduce',
  component: IntroduceSection,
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
} satisfies Meta<typeof IntroduceSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Introduce: Story = {};
