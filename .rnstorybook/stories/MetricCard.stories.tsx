import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { MetricCard } from '../../src/components/MetricCard';

const meta = {
  title: 'Components/MetricCard',
  component: MetricCard,
  decorators: [
    (Story) => (
      <View className="flex-1 bg-neutral-50 p-4">
        <Story />
      </View>
    ),
  ],
  tags: ['autodocs'],
  args: { habitName: '10 push-ups', emoji: '💪' },
} satisfies Meta<typeof MetricCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OnTrack: Story = {
  args: {
    successDays: 16,
    slipDays: 4,
    rate: 0.8,
    message: "You're at 80% — right on your 80/20. Keep stacking consistent days.",
  },
};

export const NeedsWork: Story = {
  args: {
    successDays: 6,
    slipDays: 4,
    rate: 0.6,
    message: "You're at 60% — hit 10 more consistent days in a row and you'll be on track for your 80/20.",
  },
};
