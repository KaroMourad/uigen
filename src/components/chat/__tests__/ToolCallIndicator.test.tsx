import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolCallIndicator } from "../ToolCallIndicator";
import type { ToolInvocation } from "ai";

afterEach(() => {
  cleanup();
});

test("shows Creating {filename} and a spinner while str_replace_editor create is pending", () => {
  const toolInvocation = {
    toolCallId: "1",
    toolName: "str_replace_editor",
    args: { command: "create", path: "/App.jsx" },
    state: "call",
  } as ToolInvocation;

  const { container } = render(
    <ToolCallIndicator toolInvocation={toolInvocation} />
  );

  expect(screen.getByText("Creating App.jsx")).toBeDefined();
  expect(container.querySelector("svg")?.getAttribute("class")).toContain(
    "animate-spin"
  );
  expect(container.querySelector(".bg-emerald-500")).toBeNull();
});

test("shows Creating {filename} and an emerald dot when str_replace_editor create has a result", () => {
  const toolInvocation = {
    toolCallId: "1",
    toolName: "str_replace_editor",
    args: { command: "create", path: "/App.jsx" },
    state: "result",
    result: "Success",
  } as ToolInvocation;

  const { container } = render(
    <ToolCallIndicator toolInvocation={toolInvocation} />
  );

  expect(screen.getByText("Creating App.jsx")).toBeDefined();
  expect(container.querySelector(".bg-emerald-500")).toBeDefined();
  expect(container.querySelector("svg")).toBeNull();
});

test("shows Editing {filename} for str_replace_editor str_replace with a nested path", () => {
  const toolInvocation = {
    toolCallId: "1",
    toolName: "str_replace_editor",
    args: { command: "str_replace", path: "/components/Card.jsx" },
    state: "result",
    result: "ok",
  } as ToolInvocation;

  render(<ToolCallIndicator toolInvocation={toolInvocation} />);

  expect(screen.getByText("Editing components/Card.jsx")).toBeDefined();
});

test("shows Editing {filename} for str_replace_editor insert", () => {
  const toolInvocation = {
    toolCallId: "1",
    toolName: "str_replace_editor",
    args: { command: "insert", path: "/App.jsx" },
    state: "call",
  } as ToolInvocation;

  render(<ToolCallIndicator toolInvocation={toolInvocation} />);

  expect(screen.getByText("Editing App.jsx")).toBeDefined();
});

test("shows Viewing {filename} for str_replace_editor view", () => {
  const toolInvocation = {
    toolCallId: "1",
    toolName: "str_replace_editor",
    args: { command: "view", path: "/App.jsx" },
    state: "call",
  } as ToolInvocation;

  render(<ToolCallIndicator toolInvocation={toolInvocation} />);

  expect(screen.getByText("Viewing App.jsx")).toBeDefined();
});

test("shows Undoing changes to {filename} for str_replace_editor undo_edit", () => {
  const toolInvocation = {
    toolCallId: "1",
    toolName: "str_replace_editor",
    args: { command: "undo_edit", path: "/App.jsx" },
    state: "call",
  } as ToolInvocation;

  render(<ToolCallIndicator toolInvocation={toolInvocation} />);

  expect(screen.getByText("Undoing changes to App.jsx")).toBeDefined();
});

test("shows Renaming {old} to {new} for file_manager rename", () => {
  const toolInvocation = {
    toolCallId: "1",
    toolName: "file_manager",
    args: { command: "rename", path: "/old.jsx", new_path: "/new.jsx" },
    state: "result",
    result: { success: true },
  } as ToolInvocation;

  render(<ToolCallIndicator toolInvocation={toolInvocation} />);

  expect(screen.getByText("Renaming old.jsx to new.jsx")).toBeDefined();
});

test("shows Deleting {filename} for file_manager delete", () => {
  const toolInvocation = {
    toolCallId: "1",
    toolName: "file_manager",
    args: { command: "delete", path: "/App.jsx" },
    state: "call",
  } as ToolInvocation;

  render(<ToolCallIndicator toolInvocation={toolInvocation} />);

  expect(screen.getByText("Deleting App.jsx")).toBeDefined();
});

test("falls back to the raw tool name for an unrecognized tool", () => {
  const toolInvocation = {
    toolCallId: "1",
    toolName: "some_future_tool",
    args: { command: "whatever", path: "/x" },
    state: "call",
  } as ToolInvocation;

  render(<ToolCallIndicator toolInvocation={toolInvocation} />);

  expect(screen.getByText("some_future_tool")).toBeDefined();
});

test("falls back to the raw tool name when args has no command", () => {
  const toolInvocation = {
    toolCallId: "1",
    toolName: "str_replace_editor",
    args: {},
    state: "result",
    result: "Success",
  } as ToolInvocation;

  render(<ToolCallIndicator toolInvocation={toolInvocation} />);

  expect(screen.getByText("str_replace_editor")).toBeDefined();
});
