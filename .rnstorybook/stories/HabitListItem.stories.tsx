import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';
import { View } from 'react-native';
import { fn } from 'storybook/test';

import { HabitListItem, type HabitAnswer } from '../../src/components/HabitListItem';

const meta = {
  title: 'Components/HabitListItem',
  component: HabitListItem,
  decorators: [
    (Story) => (
      <View className="flex-1 gap-2 bg-neutral-50 p-4">
        <Story />
      </View>
    ),
  ],
  tags: ['autodocs'],
  args: { name: '10 push-ups', emoji: '💪', onAnswer: fn() },
} satisfies Meta<typeof HabitListItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Unanswered: Story = {
  args: { answer: null },
};

export const AnsweredYes: Story = {
  args: { answer: true },
};

export const AnsweredNo: Story = {
  args: { answer: false },
};

export const ReadOnly: Story = {
  args: { readOnly: true },
};

export const Interactive: Story = {
  render: (args) => {
    const [answer, setAnswer] = useState<HabitAnswer>(null);
    return <HabitListItem {...args} answer={answer} onAnswer={setAnswer} />;
  },
};
