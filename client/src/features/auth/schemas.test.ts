import { describe, expect, it } from "vitest";
import {
  RESEND_COOLDOWN_SECONDS,
  cooldownSchema,
  forgotPasswordSchema,
  passwordStrength,
  resetPasswordSchema,
  signupSchema,
  verifyEmailSchema,
} from "./schemas";

describe("passwordStrength", () => {
  it("scores like the prototype meter", () => {
    expect(passwordStrength("")).toBe(0);
    expect(passwordStrength("abc")).toBe(0);
    expect(passwordStrength("abcdefgh")).toBe(1);
    expect(passwordStrength("abcdefg1")).toBe(2);
    expect(passwordStrength("abcdef1!")).toBe(3);
    expect(passwordStrength("Abcdef1!xyz")).toBe(4);
  });
});

describe("signupSchema", () => {
  const valid = { name: "Tejas", email: "t@x.dev", password: "Abcdef12", terms: true };
  it("accepts valid input", () => expect(signupSchema.safeParse(valid).success).toBe(true));
  it("mirrors the backend password rules (min 8, uppercase, number)", () => {
    expect(signupSchema.safeParse({ ...valid, password: "abcdefg1" }).success).toBe(false);
    expect(signupSchema.safeParse({ ...valid, password: "Abcdefgh" }).success).toBe(false);
    expect(signupSchema.safeParse({ ...valid, password: "Ab1" }).success).toBe(false);
  });
  it("requires accepting the terms", () => {
    expect(signupSchema.safeParse({ ...valid, terms: false }).success).toBe(false);
  });
});

describe("email code and reset schemas", () => {
  it("accepts exactly six digits", () => {
    expect(verifyEmailSchema.safeParse({ code: "123456" }).success).toBe(true);
    for (const code of ["", "12345", "1234567", "12345a", "123 456"]) {
      expect(verifyEmailSchema.safeParse({ code }).success).toBe(false);
    }
  });

  it("reset needs a code and a password that follows the signup rules", () => {
    expect(
      resetPasswordSchema.safeParse({ code: "123456", newPassword: "Brand9New" }).success,
    ).toBe(true);
    expect(
      resetPasswordSchema.safeParse({ code: "123456", newPassword: "alllower1" }).success,
    ).toBe(false);
    expect(
      resetPasswordSchema.safeParse({ code: "123456", newPassword: "NoNumbers" }).success,
    ).toBe(false);
    expect(resetPasswordSchema.safeParse({ code: "12345", newPassword: "Brand9New" }).success).toBe(
      false,
    );
  });

  it("forgot password needs a valid email", () => {
    expect(forgotPasswordSchema.safeParse({ email: "a@b.co" }).success).toBe(true);
    expect(forgotPasswordSchema.safeParse({ email: "nope" }).success).toBe(false);
  });

  it("falls back to the default cooldown when the server sends none", () => {
    expect(cooldownSchema.parse({ cooldownSeconds: 30 }).cooldownSeconds).toBe(30);
    expect(cooldownSchema.parse({}).cooldownSeconds).toBe(RESEND_COOLDOWN_SECONDS);
  });
});
