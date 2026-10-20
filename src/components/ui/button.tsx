import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

const variants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50 min-h-10 px-5 gap-2 relative overflow-hidden',
  {
    variants: {
      variant: {
        default: 'bg-brand text-white hover:bg-red-700',
        outline: 'border border-slate-200 text-ink hover:bg-slate-50',
        secondary: 'bg-slate-100 text-ink hover:bg-slate-200',
      },
      size: {
        default: 'h-10',
        sm: 'h-9 text-xs',
        lg: 'h-12 text-base',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof variants> {
  asChild?: boolean;
  isLoading?: boolean;
}

export function Button({
  asChild = false,
  variant,
  size,
  className,
  isLoading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      disabled={isLoading || disabled}
      className={cn(variants({ variant, size, className }), isLoading && 'cursor-wait opacity-80')}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          <span>{children}</span>
        </>
      ) : (
        children
      )}
    </Comp>
  );
}
