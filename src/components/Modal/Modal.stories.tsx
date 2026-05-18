import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Modal } from "./Modal";
import { Button } from "../Button/Button";

const meta: Meta = {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg", "fullscreen"] },
    hideTitle: { control: "boolean" },
    disableEscapeClose: { control: "boolean" },
    disableBackdropClose: { control: "boolean" },
  },
  args: {
    title: "Confirm action",
    description: "This operation cannot be undone.",
    size: "md",
  },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>
          Open modal
          <Modal
            title="Confirm Action"
            {...args}
            open={open}
            onClose={() => setOpen(false)}
            footer={
              <>
                {" "}
                <Button variant="secondary" onClick={() => setOpen(false)}>
                  {" "}
                  Cancel Confirm{" "}
                </Button>
              </>
            }
          >
            {" "}
            Are you sure you want to proceed?{" "}
          </Modal>{" "}
        </Button>{" "}
      </>
    );
  },
};

export const WithHiddenTitle: Story = {
  render: (args) => {
    const [open, setOpen] = useState(true);
    return (
      <Modal
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        hideTitle
        title="Screen-reader only title"
      >
        {" "}
        The title is visually hidden but announced to assistive tech.{" "}
      </Modal>
    );
  },
};

export const LargeWithLongContent: Story = {
  render: (args) => {
    const [open, setOpen] = useState(true);
    return (
      <Modal
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        size="lg"
        title="Long content example"
        footer={<Button onClick={() => setOpen(false)}>Close</Button>}
      >
        <div style={{ display: "grid", gap: 12 }}>
          {Array.from({ length: 25 }).map((_, i) => (
            <p key={i}>
              Paragraph {i + 1}: Lorem ipsum dolor sit amet, consectetur
              adipiscing elit.
            </p>
          ))}
        </div>
      </Modal>
    );
  },
};
export const Fullscreen: Story = {
  render: (args) => {
    const [open, setOpen] = useState(true);
    return (
      <Modal
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        size="fullscreen"
        title="Fullscreen modal"
        footer={<Button onClick={() => setOpen(false)}>Done</Button>}
      >
        This modal takes the whole viewport.
      </Modal>
    );
  },
};

export const DisableEscapeAndBackdrop: Story = {
  render: (args) => {
    const [open, setOpen] = useState(true);
    return (
      <Modal
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        disableEscapeClose
        disableBackdropClose
        title="Can’t close with Escape or backdrop"
        footer={<Button onClick={() => setOpen(false)}>Close</Button>}
      >
        {" "}
        Pressing Escape or clicking the backdrop won’t close this modal.
      </Modal>
    );
  },
};

export const AllSizes: Story = {
  render: (args) => {
    const [openSm, setOpenSm] = useState(false);
    const [openMd, setOpenMd] = useState(false);
    const [openLg, setOpenLg] = useState(false);
    return (
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
        <Button onClick={() => setOpenSm(true)}>Open small </Button>
        <Button onClick={() => setOpenMd(true)}>Open medium </Button>
        <Button onClick={() => setOpenLg(true)}>Open large </Button>
      </div>
    );
  },
};
