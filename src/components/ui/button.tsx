import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg",
    "font-semibold font-heading transition-all duration-200",
    "cursor-pointer select-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-primary text-primary-foreground shadow-md",
          "hover:bg-[#116a33] hover:shadow-lg hover:-translate-y-0.5",
          "active:translate-y-0 active:shadow-md",
        ],
        outline: [
          "border-2 border-primary text-primary bg-transparent",
          "hover:bg-primary hover:text-primary-foreground",
          "active:bg-[#116a33]",
        ],
        ghost: [
          "text-primary bg-transparent",
          "hover:bg-muted hover:text-primary",
        ],
        destructive: [
          "bg-destructive text-destructive-foreground shadow-md",
          "hover:bg-[#b91c1c] hover:shadow-lg hover:-translate-y-0.5",
          "active:translate-y-0",
        ],
        cta: [
          "bg-accent text-accent-foreground shadow-md",
          "hover:bg-[#b45309] hover:shadow-lg hover:-translate-y-0.5",
          "active:translate-y-0 active:shadow-md",
        ],
        secondary: [
          "bg-secondary text-secondary-foreground shadow-sm",
          "hover:bg-[#047857] hover:shadow-md hover:-translate-y-0.5",
        ],
        link: [
          "text-primary underline-offset-4 hover:underline",
          "shadow-none",
        ],
      },
      size: {
        sm: "h-9 px-4 text-sm rounded-md [&_svg]:size-4",
        md: "h-11 px-6 text-base [&_svg]:size-5",
        lg: "h-13 px-8 text-lg [&_svg]:size-5",
        xl: "h-15 px-10 text-xl [&_svg]:size-6",
        icon: "h-10 w-10 [&_svg]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
