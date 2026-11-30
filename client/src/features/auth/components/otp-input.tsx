"use client";

import { KeyRound } from "lucide-react";
import type { ComponentProps } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { OTP_LENGTH } from "../schemas";

type OtpInputProps = Omit<
  ComponentProps<typeof Input>,
  "type" | "icon" | "trailing" | "value" | "onChange" | "maxLength"
> & {
  value: string;
  onValueChange: (value: string) => void;
};

const digitsOnly = (value: string) => value.replace(/\D/g, "").slice(0, OTP_LENGTH);

export function OtpInput({ value, onValueChange, className, ...props }: OtpInputProps) {
  return (
    <Input
      {...props}
      value={value}
      type="text"
      inputMode="numeric"
      autoComplete="one-time-code"
      maxLength={OTP_LENGTH}
      pattern="[0-9]*"
      spellCheck={false}
      placeholder="000000"
      icon={<KeyRound />}
      className={cn("font-mono text-base tracking-[0.35em]", className)}
      onChange={(event) => onValueChange(digitsOnly(event.target.value))}
      onPaste={(event) => {
        // "123 456" pasted into a maxLength field would lose its last digit, so clean it first
        event.preventDefault();
        onValueChange(digitsOnly(event.clipboardData.getData("text")));
      }}
    />
  );
}
