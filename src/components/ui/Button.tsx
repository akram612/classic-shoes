import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { Slot } from '@radix-ui/react-slot';
import { Loader2 } from 'lucide-react';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background',
  {
    variants: {
      variant: {
        // Primary button
        primary: 'bg-oxblood text-white hover:bg-oxblood/90 shadow-soft hover:shadow-deep hover:-translate-y-0.5 focus:ring-2 focus:ring-gold focus:ring-offset-2',
        
        // Secondary button
        secondary: 'bg-transparent text-oxblood border border-oxblood hover:bg-oxblood/5',
        
        // Ghost button
        ghost: 'bg-transparent hover:bg-gray-100 hover:text-oxblood',
        
        // Link button
        link: 'bg-transparent underline-offset-4 hover:underline text-oxblood hover:bg-transparent',
        
        // Outline button
        outline: 'border border-input hover:bg-accent hover:text-accent-foreground',
        
        // Destructive button
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        
        // Subtle button
        subtle: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
      },
      size: {
        default: 'h-10 py-2 px-4',
        sm: 'h-9 px-3 rounded-md',
        lg: 'h-11 px-8 rounded-md',
        icon: 'h-10 w-10',
      },
      is3D: {
        true: 'transform transition-transform hover:-translate-y-0.5 hover:shadow-deep',
      },
      fullWidth: {
        true: 'w-full',
      },
      rounded: {
        true: 'rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
      is3D: false,
      fullWidth: false,
      rounded: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      is3D,
      fullWidth,
      rounded,
      asChild = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button';
    
    return (
      <Comp
        className={cn(
          buttonVariants({
            variant,
            size,
            is3D,
            fullWidth,
            rounded,
            className,
          })
        )}
        ref={ref}
        disabled={isLoading || disabled}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {children}
          </>
        ) : (
          <>
            {leftIcon && <span className="mr-2">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="ml-2">{rightIcon}</span>}
          </>
        )}
      </Comp>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
