// components/input.stories.tsx
import { Meta, StoryObj } from "@storybook/react-native";
import SignupForm from "../../features/auth/components/forms/signup-form";

const meta = {
  component: SignupForm,
} satisfies Meta<typeof SignupForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    onSubmit(data) {
      alert(JSON.stringify(data, null, 2));
    },
  },
};
