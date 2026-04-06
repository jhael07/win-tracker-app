// components/input.stories.tsx
import { Meta, StoryObj } from "@storybook/react-native";
import BasicButton from "../../components/basic-button";

const meta = {
  component: BasicButton,
} satisfies Meta<typeof BasicButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    label: "Continue",
  },
};
