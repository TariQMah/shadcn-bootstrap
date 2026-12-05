import { Component, Directive, ElementRef, booleanAttribute, computed, inject, input } from "@angular/core";
import { buttonVariants, type ButtonSize, type ButtonVariant } from "./button";

type ButtonType = "button" | "submit" | "reset";

/** True on a <button> host, so [attr.type] stays off links. */
const isButton = () => (inject(ElementRef).nativeElement as HTMLElement).tagName === "BUTTON";

/**
 * Questionnaire mirrors shadcn's multi-step question anatomy without step state.
 * Previous / Next / Skip / Submit are ordinary buttons; host navigation and show
 * one step at a time. Fixed choices use native radios or checkboxes.
 */

/** <form sbQuestionnaire> */
@Directive({ selector: "form[sbQuestionnaire]", host: { class: "questionnaire", "data-slot": "questionnaire" } })
export class SbQuestionnaire {}

@Component({
  selector: "sb-questionnaire-progress",
  host: { class: "questionnaire-progress", "data-slot": "questionnaire-progress" },
  template: "<ng-content />",
})
export class SbQuestionnaireProgress {}

/** <fieldset sbQuestionnaireItem invalid multiple> */
@Directive({
  selector: "fieldset[sbQuestionnaireItem]",
  host: {
    class: "questionnaire-item",
    "data-slot": "questionnaire-item",
    "[attr.data-invalid]": "invalid() || null",
    "[attr.data-multiple]": "multiple() || null",
  },
})
export class SbQuestionnaireItem {
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly multiple = input(false, { transform: booleanAttribute });
}

/** <legend sbQuestionnaireTitle> */
@Directive({ selector: "legend[sbQuestionnaireTitle]", host: { class: "questionnaire-title", "data-slot": "questionnaire-title" } })
export class SbQuestionnaireTitle {}

/** <p sbQuestionnaireDescription> */
@Directive({
  selector: "p[sbQuestionnaireDescription]",
  host: { class: "questionnaire-description", "data-slot": "questionnaire-description" },
})
export class SbQuestionnaireDescription {}

@Component({
  selector: "sb-questionnaire-choices",
  host: { class: "questionnaire-choices", "data-slot": "questionnaire-choices" },
  template: "<ng-content />",
})
export class SbQuestionnaireChoices {}

/** <label sbQuestionnaireChoice> */
@Directive({ selector: "label[sbQuestionnaireChoice]", host: { class: "questionnaire-choice", "data-slot": "questionnaire-choice" } })
export class SbQuestionnaireChoice {}

@Component({
  selector: "sb-questionnaire-choice-label",
  host: { class: "questionnaire-choice-label", "data-slot": "questionnaire-choice-label" },
  template: "<ng-content />",
})
export class SbQuestionnaireChoiceLabel {}

@Component({
  selector: "sb-questionnaire-choice-description",
  host: { class: "questionnaire-choice-description", "data-slot": "questionnaire-choice-description" },
  template: "<ng-content />",
})
export class SbQuestionnaireChoiceDescription {}

@Component({
  selector: "sb-questionnaire-choice-shortcut",
  host: { class: "questionnaire-choice-shortcut", "data-slot": "questionnaire-choice-shortcut" },
  template: "<ng-content />",
})
export class SbQuestionnaireChoiceShortcut {}

/** <input sbQuestionnaireInput> */
@Directive({
  selector: "input[sbQuestionnaireInput]",
  host: { class: "form-control questionnaire-input", "data-slot": "questionnaire-input" },
})
export class SbQuestionnaireInput {}

/** Give it an id and point the choices' aria-describedby at it: <sb-questionnaire-error id="detail-error"> */
@Component({
  selector: "sb-questionnaire-error",
  host: { class: "questionnaire-error", role: "alert", "data-slot": "questionnaire-error" },
  template: "<ng-content />",
})
export class SbQuestionnaireError {}

@Component({
  selector: "sb-questionnaire-actions",
  host: { class: "questionnaire-actions", "data-slot": "questionnaire-actions" },
  template: "<ng-content />",
})
export class SbQuestionnaireActions {}

/** <button sbQuestionnairePrevious variant="outline">Previous</button> */
@Directive({
  selector: "button[sbQuestionnairePrevious], a[sbQuestionnairePrevious]",
  host: {
    "data-slot": "questionnaire-previous",
    "[attr.type]": "isButton ? type() : null",
    "[attr.data-size]": "size()",
    "[attr.data-variant]": "variant()",
    "[class]": "classes()",
  },
})
export class SbQuestionnairePrevious {
  readonly variant = input<ButtonVariant>("outline");
  readonly size = input<ButtonSize>("default");
  readonly type = input<ButtonType>("button");
  protected readonly isButton = isButton();
  protected readonly classes = computed(() =>
    `${buttonVariants({ variant: this.variant(), size: this.size() })} questionnaire-previous`,
  );
}

/** <button sbQuestionnaireSkip variant="outline">Skip</button> */
@Directive({
  selector: "button[sbQuestionnaireSkip], a[sbQuestionnaireSkip]",
  host: {
    "data-slot": "questionnaire-skip",
    "[attr.type]": "isButton ? type() : null",
    "[attr.data-size]": "size()",
    "[attr.data-variant]": "variant()",
    "[class]": "classes()",
  },
})
export class SbQuestionnaireSkip {
  readonly variant = input<ButtonVariant>("outline");
  readonly size = input<ButtonSize>("default");
  readonly type = input<ButtonType>("button");
  protected readonly isButton = isButton();
  protected readonly classes = computed(() =>
    `${buttonVariants({ variant: this.variant(), size: this.size() })} questionnaire-skip`,
  );
}

/** <button sbQuestionnaireNext>Next</button> */
@Directive({
  selector: "button[sbQuestionnaireNext], a[sbQuestionnaireNext]",
  host: {
    "data-slot": "questionnaire-next",
    "[attr.type]": "isButton ? type() : null",
    "[attr.data-size]": "size()",
    "[attr.data-variant]": "variant()",
    "[class]": "classes()",
  },
})
export class SbQuestionnaireNext {
  readonly variant = input<ButtonVariant>("default");
  readonly size = input<ButtonSize>("default");
  readonly type = input<ButtonType>("button");
  protected readonly isButton = isButton();
  protected readonly classes = computed(() =>
    `${buttonVariants({ variant: this.variant(), size: this.size() })} questionnaire-next`,
  );
}

/** <button sbQuestionnaireSubmit>Submit</button> (type="submit" by default; the other actions default to "button") */
@Directive({
  selector: "button[sbQuestionnaireSubmit], a[sbQuestionnaireSubmit]",
  host: {
    "data-slot": "questionnaire-submit",
    "[attr.type]": "isButton ? type() : null",
    "[attr.data-size]": "size()",
    "[attr.data-variant]": "variant()",
    "[class]": "classes()",
  },
})
export class SbQuestionnaireSubmit {
  readonly variant = input<ButtonVariant>("default");
  readonly size = input<ButtonSize>("default");
  readonly type = input<ButtonType>("submit");
  protected readonly isButton = isButton();
  protected readonly classes = computed(() =>
    `${buttonVariants({ variant: this.variant(), size: this.size() })} questionnaire-submit`,
  );
}

export const SbQuestionnaireImports = [
  SbQuestionnaire,
  SbQuestionnaireProgress,
  SbQuestionnaireItem,
  SbQuestionnaireTitle,
  SbQuestionnaireDescription,
  SbQuestionnaireChoices,
  SbQuestionnaireChoice,
  SbQuestionnaireChoiceLabel,
  SbQuestionnaireChoiceDescription,
  SbQuestionnaireChoiceShortcut,
  SbQuestionnaireInput,
  SbQuestionnaireError,
  SbQuestionnaireActions,
  SbQuestionnairePrevious,
  SbQuestionnaireSkip,
  SbQuestionnaireNext,
  SbQuestionnaireSubmit,
] as const;
