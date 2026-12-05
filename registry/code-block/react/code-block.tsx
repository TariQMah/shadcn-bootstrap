import * as React from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const variants = { default: "", destructive: "code-block-destructive" } as const;
const sizes = { default: "", sm: "code-block-sm" } as const;

export type CodeBlockVariant = keyof typeof variants;
export type CodeBlockSize = keyof typeof sizes;
export type CodeBlockLineVariant = "default" | "added" | "removed" | "highlighted";

function CodeBlock({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { variant?: CodeBlockVariant; size?: CodeBlockSize }) {
  return (
    <div
      data-slot="code-block"
      data-variant={variant}
      data-size={size}
      className={cn("code-block", variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

function CodeBlockHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="code-block-header" className={cn("code-block-header", className)} {...props} />;
}

function CodeBlockTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="code-block-title" className={cn("code-block-title", className)} {...props} />;
}

/** In a CodeBlockHeader, or directly in CodeBlock to float at the top end (shown on hover and focus). */
function CodeBlockActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="code-block-actions" className={cn("code-block-actions", className)} {...props} />;
}

/**
 * A ghost icon button marked with data-code-block-copy. It doesn't copy by itself: add a click
 * handler (onClick here, or one delegated listener for the page) that writes `value` to the
 * clipboard, e.g. navigator.clipboard.writeText(value).
 */
function CodeBlockCopyButton({
  className,
  value,
  children,
  ...props
}: React.ComponentProps<"button"> & { value?: string }) {
  return (
    <button
      type="button"
      aria-label="Copy"
      data-slot="code-block-copy-button"
      data-code-block-copy={value ?? ""}
      className={buttonVariants({ variant: "ghost", size: "icon", className: cn("btn-xs", className) })}
      {...props}
    >
      {children ?? (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
      )}
    </button>
  );
}

type CodeBlockContentProps = React.ComponentProps<"pre"> & {
  /** Wrap long lines instead of scrolling. */
  wrap?: boolean;
  /** Number each line. A string child is split into lines. */
  lineNumbers?: boolean;
  /** The number of the first line, when lineNumbers is set. */
  startLine?: number;
};

function CodeBlockContent({
  className,
  children,
  style,
  wrap = false,
  lineNumbers = false,
  startLine = 1,
  ...props
}: CodeBlockContentProps) {
  const lines =
    lineNumbers && typeof children === "string"
      ? children.replace(/\n$/, "").split("\n").map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)
      : children;
  // Widen the gutter past 3 digits (the CSS default) so numbers like 1006 fit.
  const digits = String(startLine - 1 + React.Children.count(lines)).length;
  return (
    <pre
      data-slot="code-block-content"
      data-wrap={wrap || undefined}
      data-numbered={lineNumbers || undefined}
      dir="ltr"
      tabIndex={0}
      style={{
        ...(lineNumbers && { counterReset: `line ${startLine - 1}` }),
        ...(lineNumbers && digits > 3 && ({ "--code-block-gutter": `${digits}ch` } as React.CSSProperties)),
        ...style,
      }}
      className={cn("code-block-content", lineNumbers && "code-block-numbered", wrap && "code-block-wrap", className)}
      {...props}
    >
      <code data-slot="code-block-code" className="code-block-code">
        {lines}
      </code>
    </pre>
  );
}

const lineVariants = {
  default: "",
  added: "code-block-line-added",
  removed: "code-block-line-removed",
  highlighted: "code-block-line-highlighted",
} as const;

function CodeBlockLine({
  className,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<"span"> & { variant?: CodeBlockLineVariant }) {
  // An empty line holds a newline so copying a selection keeps blank lines.
  const empty = children === undefined || children === null || children === "" || (Array.isArray(children) && children.length === 0);
  return (
    <span data-slot="code-block-line" data-variant={variant} className={cn("code-block-line", lineVariants[variant], className)} {...props}>
      {empty ? "\n" : children}
    </span>
  );
}

function CodeBlockFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="code-block-footer" className={cn("code-block-footer", className)} {...props} />;
}

export {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
  CodeBlockLine,
  CodeBlockFooter,
};
