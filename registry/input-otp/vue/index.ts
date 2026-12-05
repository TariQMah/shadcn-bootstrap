// The `pattern` values shadcn imports from the input-otp package, mapped to Bootstrap's three
// character sets (data-bs-type).
export const REGEXP_ONLY_DIGITS = "^\\d+$";
export const REGEXP_ONLY_CHARS = "^[a-zA-Z]+$";
export const REGEXP_ONLY_DIGITS_AND_CHARS = "^[a-zA-Z0-9]+$";

export const otpTypes = {
  [REGEXP_ONLY_DIGITS]: "numeric",
  [REGEXP_ONLY_CHARS]: "alpha",
  [REGEXP_ONLY_DIGITS_AND_CHARS]: "alphanumeric",
} as const;

export type InputOTPPattern = keyof typeof otpTypes;

export { default as InputOTP } from "./InputOTP.vue";
export { default as InputOTPGroup } from "./InputOTPGroup.vue";
export { default as InputOTPSlot } from "./InputOTPSlot.vue";
export { default as InputOTPSeparator } from "./InputOTPSeparator.vue";
