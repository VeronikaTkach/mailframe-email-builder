import { Button } from '@consta/uikit/Button';
import { Text } from '@consta/uikit/Text';
import { Element, useEditor, useNode, type Node } from '@craftjs/core';
import { MjmlBlock } from '../MjmlBlock';

export const MjmlSectionSettings = () => {
  const { id, childNodes } = useNode((node) => ({
    id: node.id,
    childNodes: node.data.nodes || [],
  }));
  const { actions, query } = useEditor();

  const canAddColumn = childNodes.length < 4;

  return (
    <div className="space-y-4">
      <Text view="secondary" size="s">
        Колонки ({childNodes.length}/4)
      </Text>
      <div className="flex space-x-2">
        <Button
          size="xs"
          label="Добавить колонку"
          disabled={!canAddColumn}
          onClick={() => {
            if (canAddColumn) {
              const newNode = query.createNode(<Element is={MjmlBlock} canvas />);
              actions.add(newNode, id);
            }
          }}
        />
      </div>
    </div>
  );
};
