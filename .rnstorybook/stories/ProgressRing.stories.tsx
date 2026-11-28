import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { ProgressRing } from '../../src/components/ProgressRing';

const meta = {
  title: 'Components/ProgressRing',
  component: ProgressRing,
  decorators: [
    (Story) => (
      <View className="flex-1 items-center justify-center bg-neutral-50 p-4">
        <Story />
      </View>
    ),
  ],
  tags: ['autodocs'],
  args: { label: 'This week' },
} satisfies Meta<typeof ProgressRing>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = { args: { progress: 0 } };
export const Low: Story = { args: { progress: 0.3 } };
export const OnTrack: Story = { args: { progress: 0.8 } };
export const Full: Story = { args: { progress: 1 } };
