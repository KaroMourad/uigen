"use client";

import { Loader2 } from "lucide-react";
import type { ToolInvocation } from "ai";

interface ToolCallIndicatorProps {
  toolInvocation: ToolInvocation;
}

function formatPath(path: unknown): string {
  if (typeof path !== "string") return "";
  return path.startsWith("/") ? path.slice(1) : path;
}

export function getToolCallMessage(toolInvocation: ToolInvocation): string {
  const { toolName, args } = toolInvocation;
  const command = (args as Record<string, unknown> | undefined)?.command;
  const path = formatPath((args as Record<string, unknown> | undefined)?.path);

  if (toolName === "str_replace_editor") {
    switch (command) {
      case "create":
        return `Creating ${path}`;
      case "str_replace":
      case "insert":
        return `Editing ${path}`;
      case "view":
        return `Viewing ${path}`;
      case "undo_edit":
        return `Undoing changes to ${path}`;
    }
  }

  if (toolName === "file_manager") {
    switch (command) {
      case "rename": {
        const newPath = formatPath(
          (args as Record<string, unknown> | undefined)?.new_path
        );
        return `Renaming ${path} to ${newPath}`;
      }
      case "delete":
        return `Deleting ${path}`;
    }
  }

  return toolName; // fallback for unrecognized tool/command combos
}

export function ToolCallIndicator({ toolInvocation }: ToolCallIndicatorProps) {
  const isComplete = toolInvocation.state === "result" && !!toolInvocation.result;
  const message = getToolCallMessage(toolInvocation);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200">
      {isComplete ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
      )}
      <span className="text-neutral-700">{message}</span>
    </div>
  );
}
