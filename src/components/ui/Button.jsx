import React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className,
    isLoading,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-green/20 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-brand-green text-white hover:bg-brand-green/90 shadow-lg hover:shadow-xl hover:-translate-y-0.5",
        secondary: "bg-brand-gold text-white hover:bg-brand-gold/90 shadow-lg hover:shadow-xl hover:-translate-y-0.5",
        outline: "bg-transparent border-2 border-brand-green text-brand-green hover:bg-brand-green/5",
        ghost: "bg-transparent text-slate-600 hover:text-brand-green hover:bg-slate-100",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            disabled={isLoading}
            {...props}
        >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {children}
        </button>
    );
};

export default Button;
