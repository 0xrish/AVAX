import React from 'react';
import { Loader2 } from 'lucide-react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: Variant;
	icon?: React.ElementType;
	loading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
	variant = 'primary',
	icon: Icon,
	loading = false,
	className = '',
	children,
	...props
}) => {
	const base = 'inline-flex items-center gap-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';
	const variants: Record<Variant, string> = {
		primary: 'bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-600',
		secondary: 'bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 focus:ring-gray-200 dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700',
		ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800'
	};

	return (
		<button className={`${base} ${variants[variant]} ${className}`} disabled={loading || props.disabled} {...props}>
			{loading ? (
				<Loader2 className="w-4 h-4 animate-spin" />
			) : Icon ? (
				<Icon className="w-4 h-4" />
			) : null}
			<span>{children}</span>
		</button>
	);
};