import React from 'react';

interface Props {
	size?: 'sm' | 'md' | 'lg';
}

const sizeMap: Record<NonNullable<Props['size']>, string> = {
	sm: 'w-5 h-5',
	md: 'w-8 h-8',
	lg: 'w-12 h-12'
};

const LoadingSpinner: React.FC<Props> = ({ size = 'md' }) => (
	<div className="inline-flex items-center justify-center">
		<svg className={`animate-spin text-indigo-600 ${sizeMap[size]}`} viewBox="0 0 24 24">
			<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
			<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
		</svg>
	</div>
);

export default LoadingSpinner;