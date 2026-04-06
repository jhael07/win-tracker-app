import type { Preview } from "@storybook/react-native";

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: "dark", // Set your default here
      values: [
        { name: "light", value: "#F8F8F8" },
        { name: "dark", value: "#1A1A1A" }, // Your custom dark color
        { name: "brand", value: "#007AFF" },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
