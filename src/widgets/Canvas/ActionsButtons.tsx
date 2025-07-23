import { IconBackward } from '@consta/icons/IconBackward';
import { IconForward } from '@consta/icons/IconForward';
import { Button } from '@consta/uikit/Button';
import { useEditor } from '@craftjs/core';
import React from 'react';

export const UndoRedoButtons: React.FC = () => {
  const { actions } = useEditor();
  return (
    <>
      <Button
        view="ghost"
        size="xs"
        iconLeft={IconBackward}
        onClick={() => actions.history.undo()}
        title="Отменить"
      />
      <Button
        view="ghost"
        size="xs"
        iconLeft={IconForward}
        onClick={() => actions.history.redo()}
        title="Повторить"
      />
    </>
  );
};
