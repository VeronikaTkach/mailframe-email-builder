import { useNode, type Node } from '@craftjs/core';
import { MjmlBlock } from '../MjmlBlock'
import { MjmlSectionSettings } from './MjmlSectionSettings';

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
