import { Code, Cpu, Network, Users } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import type { InterviewType } from "./schemas";

export const TYPE_ICON: Record<InterviewType, ComponentType<SVGProps<SVGSVGElement>>> = {
  behavioral: Users,
  technical: Cpu,
  dsa: Code,
  "system-design": Network,
};
