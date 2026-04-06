// components/input.stories.tsx
import { Meta, StoryObj } from "@storybook/react-native";
import { BasicInput } from "../../components/basic-input";

const meta = {
  component: BasicInput,
} satisfies Meta<typeof BasicInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    label: "Name",
    placeholder: "Enter your name",
  },
};
