import { useNode } from '@craftjs/core';
import { MjmlWrapperSettings } from './MjmlWrapperSettings';

export const MjmlWrapper = ({ children, ...props }: any) => {
  const {
    connectors: { connect },
  } = useNode();
  return (
    <div
      {...props}
      ref={(ref) => {
        if (ref) {
          connect(ref);
        }
      }}
      style={{
        border: '1px solid #e0e0e0',
        padding: '20px',
        background: '#fff',
        minHeight: '500px',
      }}
    >
      {children}
    </div>
  );
};

MjmlWrapper.craft = {
  props: {},
  name: 'Wrapper',
  related: {
    settings: MjmlWrapperSettings,
  },
  rules: {
    canMoveIn: (incoming: any) => incoming.every((node: any) => node.data.name === 'Section'),
  },
};
