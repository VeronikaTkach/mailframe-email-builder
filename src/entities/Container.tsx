import { useNode } from '@craftjs/core';

export const Container = ({
  children,
  background = '#fff',
  borderRadius = 8,
  padding = 20,
  emailWidth = 730,
  style = {},
  ...props
}: any) => {
  const {
    connectors: { connect, drag },
  } = useNode();

  return (
    <div
      {...props}
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      style={{
        background,
        borderRadius,
        padding,
        width: emailWidth,
        margin: '0 auto',
        minHeight: 500,
        position: 'relative',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

Container.craft = {
  props: {
    background: '#fff',
    borderRadius: 8,
    padding: 20,
    emailWidth: 730,
    style: {},
  },
  name: 'Container',
  rules: {
    canMoveIn: () => true,
  },
};
