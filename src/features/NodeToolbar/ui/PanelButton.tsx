import React from 'react';

type PanelButtonProps = {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  title?: string;
  onDragStart?: (e: React.DragEvent) => void;
  'data-drag-handle'?: string;
};

export const PanelButton = React.forwardRef<HTMLButtonElement, PanelButtonProps>(
  ({ children, ...props }, ref) => (
    <button
      ref={ref}
      {...props}
      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded border-none bg-transparent text-white transition-colors duration-200 ease-in-out hover:bg-blue-600"
    >
      {children}
    </button>
  ),
);

PanelButton.displayName = 'PanelButton';
