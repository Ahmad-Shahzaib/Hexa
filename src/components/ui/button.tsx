import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
const variants=cva('inline-flex items-center justify-center rounded-md text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:opacity-50 min-h-10 px-5', {variants:{variant:{default:'bg-brand text-white hover:bg-red-700',outline:'border border-slate-200 text-ink hover:bg-slate-50',secondary:'bg-slate-100 text-ink hover:bg-slate-200'},size:{default:'h-10',sm:'h-9 text-xs',lg:'h-12 text-base'}},defaultVariants:{variant:'default',size:'default'}});
export function Button({asChild=false,variant,size,className,...props}:ButtonHTMLAttributes<HTMLButtonElement>&VariantProps<typeof variants>&{asChild?:boolean}){const Comp=asChild?Slot:'button';return <Comp className={cn(variants({variant,size,className}))} {...props}/>;}
