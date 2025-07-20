import { useNode } from '@craftjs/core'

// Editor component
export const MjmlBlock = ({ children, style = {}, ...props }: any) => {
  const {
    connectors: { connect, drag },
  } = useNode();
  return (
    <div
      {...props}
      ref={(ref: HTMLDivElement | null) => {
        if (ref) {
          connect(drag(ref));
        }
      }}
      style={{
        padding: '10px',
        minHeight: '50px',
        border: '1px dashed #6366f1',
        background: 'rgba(99, 102, 241, 0.05)',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Settings Panel
const MjmlBlockSettings = () => {
  return (
    <div>
      <p>Настройки для блока появятся здесь.</p>
    </div>
  );
};

MjmlBlock.craft = {
  props: {
    style: {
      flex: 1,
      width: '100%',
    },
  },
  name: 'Блок',
  related: {
    settings: MjmlBlockSettings,
  },
  rules: {
    canMoveIn: () => true,
  },
}; 