import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    type: {
      control: "select",
      options: ["text", "email", "password", "search", "tel", "url"],
    },
    hideLabel: { control: "boolean" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Email",
    placeholder: "you@example.com",
    size: "md",
    type: "email",
  },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {};
export const WithHelperText: Story = {
  args: { helperText: "We’ll never share your email." },
};

export const Required: Story = { args: { required: true } };

export const ErrorState: Story = {
  args: { error: "Please enter a valid email address." },
};

export const WithAdornments: Story = {
  args: {
    startAdornment: "📧",
    endAdornment: "@",
    placeholder: "name@domain.com",
  },
};

export const Disabled: Story = {
  args: { disabled: true, placeholder: "Disabled" },
};

export const HiddenLabel: Story = {
  args: { hideLabel: true, placeholder: "Email (label is visually hidden)" },
};

export const AllSizes: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: "1rem", maxWidth: 420 }}>
      <Input {...args} size="sm" label="Email (sm)" placeholder="small size" />
      <Input {...args} size="md" label="Email (md)" placeholder="medium size" />
      <Input {...args} size="lg" label="Email (lg)" placeholder="large size" />
    </div>
  ),
};
