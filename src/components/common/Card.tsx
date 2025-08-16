import React from 'react';

type Props = React.HTMLAttributes<HTMLDivElement>;

export const Card = ({ className = '', ...props }: Props) => (
	<div className={`bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-800 ${className}`} {...props} />
);

export const CardHeader = ({ className = '', ...props }: Props) => (
	<div className={`p-4 ${className}`} {...props} />
);

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ className = '', ...props }) => (
	<h3 className={`text-lg font-semibold text-gray-800 dark:text-white ${className}`} {...props} />
);

export const CardContent = ({ className = '', ...props }: Props) => (
	<div className={`${className}`} {...props} />
);