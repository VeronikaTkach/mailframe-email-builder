import { ROOT_NODE } from '@craftjs/core';
import React from 'react';
import { useNodeToolbar } from './model/useNodeToolbar';
import { NodeToolbar } from './ui/NodeToolbar';

type RenderNodeProps = {
  render: React.ReactElement;
};

export const RenderNodeWithToolbar = ({ render }: RenderNodeProps) => {
  const {
    id,
    deletable,
    isToolbarVisible,
    indicatorRef,
    dragRef,
    handleToolbarMouseEnter,
    handleToolbarMouseLeave,
    handleDragStart,
    handleSave,
    handleCopy,
    handleDelete,
  } = useNodeToolbar();

  return (
    <>
      {isToolbarVisible && id !== ROOT_NODE && (
        <NodeToolbar
          deletable={deletable}
          indicatorRef={indicatorRef}
          dragRef={dragRef}
          onMouseEnter={handleToolbarMouseEnter}
          onMouseLeave={handleToolbarMouseLeave}
          onDragStart={handleDragStart}
          onSave={handleSave}
          onCopy={handleCopy}
          onDelete={handleDelete}
        />
      )}
      {render}
    </>
  );
};
