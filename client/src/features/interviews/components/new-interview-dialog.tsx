"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ROUTES } from "@/config/routes";
import { getErrorMessage } from "@/lib/api/errors";
import { useCreateInterview } from "../hooks";
import { toCreateInput, type InterviewSetupValues } from "../schemas";
import { SetupForm } from "./setup-form";

interface NewInterviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaults?: Partial<InterviewSetupValues>;
}

export function NewInterviewDialog({ open, onOpenChange, defaults }: NewInterviewDialogProps) {
  const router = useRouter();
  const create = useCreateInterview();

  const start = (values: InterviewSetupValues) =>
    create.mutate(toCreateInput(values), {
      onSuccess: (result) => {
        onOpenChange(false);
        router.push(ROUTES.interview(result.interviewId));
      },
      onError: (error) =>
        toast.error(getErrorMessage(error, "Couldn’t start the interview. Please try again.")),
    });

  return (
    <Dialog open={open} onOpenChange={(next) => !create.isPending && onOpenChange(next)}>
      <DialogContent className="top-[8vh] max-h-[84vh] w-[min(520px,94vw)] overflow-y-auto p-6">
        <DialogTitle className="text-[17px] font-semibold">New mock interview</DialogTitle>
        <DialogDescription className="mt-1 mb-5 text-[13px] text-fg-muted">
          Chat with an AI interviewer. You’ll get a scored report at the end.
        </DialogDescription>
        <SetupForm
          defaults={defaults}
          submitLabel="Start interview"
          pending={create.isPending}
          onSubmit={start}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
