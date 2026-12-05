import { Component, booleanAttribute, computed, contentChildren, input, numberAttribute } from "@angular/core";

export type CodeBlockVariant = "default" | "destructive";
export type CodeBlockSize = "default" | "sm";
export type CodeBlockLineVariant = "default" | "added" | "removed" | "highlighted";

/** <sb-code-block variant="destructive" size="sm"> */
@Component({
  selector: "sb-code-block",
  host: {
    class: "code-block",
    "data-slot": "code-block",
    "[attr.data-variant]": "variant()",
    "[attr.data-size]": "size()",
    "[class.code-block-destructive]": "variant() === 'destructive'",
    "[class.code-block-sm]": "size() === 'sm'",
  },
  template: "<ng-content />",
})
export class SbCodeBlock {
  readonly variant = input<CodeBlockVariant>("default");
  readonly size = input<CodeBlockSize>("default");
}

@Component({ selector: "sb-code-block-header", host: { class: "code-block-header", "data-slot": "code-block-header" }, template: "<ng-content />" })
export class SbCodeBlockHeader {}

@Component({ selector: "sb-code-block-title", host: { class: "code-block-title", "data-slot": "code-block-title" }, template: "<ng-content />" })
export class SbCodeBlockTitle {}

/** In sb-code-block-header, or directly in sb-code-block to float at the top end. */
@Component({ selector: "sb-code-block-actions", host: { class: "code-block-actions", "data-slot": "code-block-actions" }, template: "<ng-content />" })
export class SbCodeBlockActions {}

@Component({ selector: "sb-code-block-footer", host: { class: "code-block-footer", "data-slot": "code-block-footer" }, template: "<ng-content />" })
export class SbCodeBlockFooter {}

/**
 * <button sbCodeBlockCopyButton [value]="code" (click)="copy(code)">: a ghost icon button marked with
 * data-code-block-copy. It doesn't copy by itself; your click handler writes the text to the clipboard.
 */
@Component({
  selector: "button[sbCodeBlockCopyButton]",
  host: {
    type: "button",
    class: "btn btn-text btn-icon btn-xs",
    "aria-label": "Copy",
    "data-slot": "code-block-copy-button",
    "[attr.data-code-block-copy]": "value() ?? ''",
  },
  template: `<ng-content><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" /></svg></ng-content>`,
})
export class SbCodeBlockCopyButton {
  readonly value = input<string>();
}

/** <span sbCodeBlockLine variant="added"> */
@Component({
  selector: "span[sbCodeBlockLine]",
  host: {
    class: "code-block-line",
    "data-slot": "code-block-line",
    "[attr.data-variant]": "variant()",
    "[class.code-block-line-added]": "variant() === 'added'",
    "[class.code-block-line-removed]": "variant() === 'removed'",
    "[class.code-block-line-highlighted]": "variant() === 'highlighted'",
  },
  template: "<ng-content />",
})
export class SbCodeBlockLine {
  readonly variant = input<CodeBlockLineVariant>("default");
}

/**
 * <pre sbCodeBlockContent [code]="text" [lineNumbers]="true" [startLine]="42">, or with
 * <span sbCodeBlockLine> children instead of [code]. Renders the inner <code> itself.
 */
@Component({
  selector: "pre[sbCodeBlockContent]",
  imports: [SbCodeBlockLine],
  host: {
    class: "code-block-content",
    "data-slot": "code-block-content",
    dir: "ltr",
    tabindex: "0",
    "[attr.data-wrap]": "wrap() || null",
    "[attr.data-numbered]": "lineNumbers() || null",
    "[class.code-block-numbered]": "lineNumbers()",
    "[class.code-block-wrap]": "wrap()",
    "[style.counter-reset]": "lineNumbers() ? 'line ' + (startLine() - 1) : null",
    "[style.--code-block-gutter]": "gutter()",
  },
  template: `<code data-slot="code-block-code" class="code-block-code">@if (code() !== undefined && lineNumbers()) {@for (line of lines(); track $index) {<span sbCodeBlockLine>{{ line || "\\n" }}</span>}} @else if (code() !== undefined) {<ng-container>{{ code() }}</ng-container>} @else {<ng-content />}</code>`,
})
export class SbCodeBlockContent {
  readonly code = input<string>();
  readonly wrap = input(false, { transform: booleanAttribute });
  readonly lineNumbers = input(false, { transform: booleanAttribute });
  readonly startLine = input(1, { transform: (value: unknown) => numberAttribute(value, 1) });
  protected readonly lines = computed(() => (this.code() ?? "").replace(/\n$/, "").split("\n"));
  /** The <span sbCodeBlockLine> children, when [code] isn't passed. */
  private readonly projected = contentChildren(SbCodeBlockLine, { descendants: true });
  // Widen the gutter past 3 digits (the CSS default) so numbers like 1006 fit.
  protected readonly gutter = computed(() => {
    const count = this.code() === undefined ? this.projected().length : this.lines().length;
    const digits = String(this.startLine() - 1 + count).length;
    return this.lineNumbers() && digits > 3 ? `${digits}ch` : null;
  });
}

export const SbCodeBlockImports = [
  SbCodeBlock, SbCodeBlockHeader, SbCodeBlockTitle, SbCodeBlockActions, SbCodeBlockCopyButton,
  SbCodeBlockContent, SbCodeBlockLine, SbCodeBlockFooter,
] as const;
