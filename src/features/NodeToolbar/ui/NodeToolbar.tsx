import { Copy, GripVertical, Save, Trash2 } from 'lucide-react';
import React, { type DragEvent, type MouseEvent } from 'react';
import ReactDOM from 'react-dom';
import { PanelButton } from './PanelButton';

type NodeToolbarProps = {
  deletable: boolean;
  indicatorRef: React.RefObject<HTMLDivElement | null>;
  dragRef: React.Ref<HTMLButtonElement>;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onDragStart: (e: DragEvent) => void;
  onCopy: (e: MouseEvent) => void;
  onDelete: (e: MouseEvent) => void;
  onSave: (e: MouseEvent) => void;
};

export const NodeToolbar = ({
  deletable,
  indicatorRef,
  dragRef,
  onMouseEnter,
  onMouseLeave,
  onDragStart,
  onCopy,
  onDelete,
  onSave,
}: NodeToolbarProps) => {
  return ReactDOM.createPortal(
    <div
      ref={indicatorRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="fixed z-[9999] flex w-8 min-h-8 flex-col items-center gap-1 rounded-md bg-[var(--accent)] p-1"
    >
      <PanelButton title="Сохранить" onClick={onSave}>
        <Save size={16} />
      </PanelButton>
      <PanelButton
        title="Переместить"
        ref={dragRef}
        onDragStart={onDragStart}
        data-drag-handle="RenderNode"
      >
        <GripVertical size={16} />
      </PanelButton>
      <PanelButton title="Копировать" onClick={onCopy}>
        <Copy size={16} />
      </PanelButton>
      {deletable ? (
        <PanelButton title="Удалить" onClick={onDelete}>
          <Trash2 size={16} />
        </PanelButton>
      ) : null}
    </div>,
    document.body,
  );
};
