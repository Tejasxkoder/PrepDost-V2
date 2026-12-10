import { clsx } from "clsx";
import Image from "next/image";
import { SITE } from "@/config/site";

export function BrandMark({ small = false }: { small?: boolean }) {
  return (
    <>
      <span className={clsx("brand-tile", small && "sm")}>
        <Image src="/logo.png" alt="" width={116} height={58} priority={!small} />
      </span>
      <span className={clsx("brand-name", small && "sm")}>{SITE.name}</span>
    </>
  );
}
