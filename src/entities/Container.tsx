import { useNode } from "@craftjs/core"

export const Container = ({ children, style, ...props }: any) => {
  const { connectors: { connect, drag } } = useNode();

  console.log('[CONTAINER] style', style);

  return (
    <div
      {...props}
      ref={(ref) => {
        if (ref) {
          connect(drag(ref));
        }
      }}
      style={style}
    >
      {children}
    </div>
  );
};

Container.craft = {
  props: {
    style: {
      minHeight: '500px',
      background: '#fff',
      borderRadius: '8px',
      padding: '20px',
      position: 'relative',
    },
  },
  name: 'Container',
  rules: {
    canMoveIn: () => true,
  },
}; 