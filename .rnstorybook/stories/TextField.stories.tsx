import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { TextField } from '../../src/components/TextField';

const meta = {
  title: 'Components/TextField',
  component: TextField,
  decorators: [
    (Story) => (
      <View className="flex-1 bg-neutral-50 p-4">
        <Story />
      </View>
    ),
  ],
  tags: ['autodocs'],
  args: { label: 'Email', placeholder: 'you@example.com' },
} satisfies Meta<typeof TextField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithError: Story = {
  args: { error: 'Enter a valid email address' },
};
