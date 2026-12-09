import PrivacyPage from './PrivacyPage';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'pages/privacy/PrivacyPage',
  component: PrivacyPage,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof PrivacyPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
