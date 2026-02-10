import { clsx } from 'clsx';
import { HTMLAttributes, ReactNode } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    hover?: boolean;
}

export const Card = ({ className, children, hover = false, ...props }: CardProps) => {
    return (
        <div
            className={clsx(
                'bg-white rounded-lg shadow-md border border-gray-200 p-6',
                hover && 'transition-shadow hover:shadow-lg',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};
