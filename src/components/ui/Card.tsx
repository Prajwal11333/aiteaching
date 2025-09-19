import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = false,
  gradient = false
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -2 } : undefined}
      className={clsx(
        'rounded-2xl transition-all duration-200',
        gradient
          ? 'bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900'
          : 'bg-white dark:bg-gray-800',
        'shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-700',
        className
      )}
    >
      {children}
    </motion.div>
  );
};