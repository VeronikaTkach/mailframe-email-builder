import { Button } from '@consta/uikit/Button'
import { Text } from '@consta/uikit/Text'
import { Element, useEditor, useNode, type Node } from '@craftjs/core'
import { MjmlBlock } from './MjmlBlock'

// Editor component
export const MjmlSection = ({ children, ...props }: any) => {
  const {
    connectors: { connect },
  } = useNode();

  return (
    <div
      {...props}
      ref={(ref) => {
        if (ref) connect(ref);
      }}
      style={{
        padding: '10px',
        margin: '10px 0',
        border: '1px dashed #999',
        background: 'rgba(0,0,0,0.03)',
        display: 'flex',
        gap: '10px',
        minHeight: '100px',
      }}
    >
      {children}
    </div>
  );
};

// Settings Panel
const MjmlSectionSettings = () => {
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

MjmlSection.craft = {
  props: {
  },
  name: 'Section',
  related: {
    settings: MjmlSectionSettings,
  },
  rules: {
    canMoveIn: (nodes: Node[]) =>
      nodes.every((node) => node.data.type === MjmlBlock),
  },
};
