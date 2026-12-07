declare module "lucide-react" {
  import type { ComponentType, SVGProps } from "react";

  export type LucideIcon = ComponentType<
    SVGProps<SVGSVGElement> & {
      size?: string | number;
      strokeWidth?: string | number;
      absoluteStrokeWidth?: boolean;
    }
  >;

  export const ArrowDown: LucideIcon;
  export const ArrowDownRight: LucideIcon;
  export const ArrowRight: LucideIcon;
  export const ArrowUpRight: LucideIcon;
  export const Github: LucideIcon;
  export const Linkedin: LucideIcon;
  export const Mail: LucideIcon;
  export const Menu: LucideIcon;
  export const X: LucideIcon;
}
