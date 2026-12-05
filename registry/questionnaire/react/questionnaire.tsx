import * as React from "react";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonSize, type ButtonVariant } from "@/components/ui/button";

/**
 * Questionnaire mirrors shadcn's multi-step question anatomy (Progress, Item, Choices,
 * Actions) without the @shadcn/react behavior library. There is no step state here:
 * Previous / Next / Skip / Submit are ordinary buttons or links. Show one step per
 * example (or host your own navigation). Fixed choices use native radios or checkboxes
 * (`.radio` / `.check`); freeform answers use `.form-control`.
 */

function Questionnaire({ className, ...props }: React.ComponentProps<"form">) {
  return <form data-slot="questionnaire" className={cn("questionnaire", className)} {...props} />;
}

function QuestionnaireProgress({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="questionnaire-progress" className={cn("questionnaire-progress", className)} {...props} />;
}

type QuestionnaireItemProps = React.ComponentProps<"fieldset"> & {
  /** Marks the item invalid from an external validator. */
  invalid?: boolean;
  /** Hint that fixed choices should be checkboxes; style-only without step state. */
  multiple?: boolean;
};

function QuestionnaireItem({ className, invalid, multiple, disabled, ...props }: QuestionnaireItemProps) {
  return (
    <fieldset
      data-slot="questionnaire-item"
      data-invalid={invalid || undefined}
      data-multiple={multiple || undefined}
      disabled={disabled}
      className={cn("questionnaire-item", className)}
      {...props}
    />
  );
}

function QuestionnaireTitle({ className, ...props }: React.ComponentProps<"legend">) {
  return <legend data-slot="questionnaire-title" className={cn("questionnaire-title", className)} {...props} />;
}

function QuestionnaireDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="questionnaire-description" className={cn("questionnaire-description", className)} {...props} />;
}

function QuestionnaireChoices({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="questionnaire-choices" className={cn("questionnaire-choices", className)} {...props} />;
}

function QuestionnaireChoice({ className, ...props }: React.ComponentProps<"label">) {
  return <label data-slot="questionnaire-choice" className={cn("questionnaire-choice", className)} {...props} />;
}

function QuestionnaireChoiceLabel({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="questionnaire-choice-label" className={cn("questionnaire-choice-label", className)} {...props} />;
}

function QuestionnaireChoiceDescription({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="questionnaire-choice-description" className={cn("questionnaire-choice-description", className)} {...props} />
  );
}

function QuestionnaireChoiceShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span data-slot="questionnaire-choice-shortcut" className={cn("questionnaire-choice-shortcut", className)} {...props} />
  );
}

function QuestionnaireInput({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="questionnaire-input"
      className={cn("form-control questionnaire-input", className)}
      {...props}
    />
  );
}

/** Give it an id and point the choices' aria-describedby at it, so the error is read with the question. */
function QuestionnaireError({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="alert" data-slot="questionnaire-error" className={cn("questionnaire-error", className)} {...props} />;
}

function QuestionnaireActions({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="questionnaire-actions" className={cn("questionnaire-actions", className)} {...props} />;
}

type QuestionnaireNavProps = React.ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

function QuestionnairePrevious({
  children = "Previous",
  className,
  size = "default",
  variant = "outline",
  type = "button",
  ...props
}: QuestionnaireNavProps) {
  return (
    <button
      type={type}
      data-slot="questionnaire-previous"
      data-size={size}
      data-variant={variant}
      className={cn(buttonVariants({ size, variant }), "questionnaire-previous", className)}
      {...props}
    >
      {children}
    </button>
  );
}

function QuestionnaireSkip({
  children = "Skip",
  className,
  size = "default",
  variant = "outline",
  type = "button",
  ...props
}: QuestionnaireNavProps) {
  return (
    <button
      type={type}
      data-slot="questionnaire-skip"
      data-size={size}
      data-variant={variant}
      className={cn(buttonVariants({ size, variant }), "questionnaire-skip", className)}
      {...props}
    >
      {children}
    </button>
  );
}

function QuestionnaireNext({
  children = "Next",
  className,
  size = "default",
  variant = "default",
  type = "button",
  ...props
}: QuestionnaireNavProps) {
  return (
    <button
      type={type}
      data-slot="questionnaire-next"
      data-size={size}
      data-variant={variant}
      className={cn(buttonVariants({ size, variant }), "questionnaire-next", className)}
      {...props}
    >
      {children}
    </button>
  );
}

function QuestionnaireSubmit({
  children = "Submit",
  className,
  size = "default",
  variant = "default",
  type = "submit",
  ...props
}: QuestionnaireNavProps) {
  return (
    <button
      type={type}
      data-slot="questionnaire-submit"
      data-size={size}
      data-variant={variant}
      className={cn(buttonVariants({ size, variant }), "questionnaire-submit", className)}
      {...props}
    >
      {children}
    </button>
  );
}

export {
  Questionnaire,
  QuestionnaireProgress,
  QuestionnaireItem,
  QuestionnaireTitle,
  QuestionnaireDescription,
  QuestionnaireChoices,
  QuestionnaireChoice,
  QuestionnaireChoiceLabel,
  QuestionnaireChoiceDescription,
  QuestionnaireChoiceShortcut,
  QuestionnaireInput,
  QuestionnaireError,
  QuestionnaireActions,
  QuestionnairePrevious,
  QuestionnaireSkip,
  QuestionnaireNext,
  QuestionnaireSubmit,
};
