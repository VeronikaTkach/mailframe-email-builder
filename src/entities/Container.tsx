import { useNode } from '@craftjs/core';

function getPaddingString(p: { top: number; right: number; bottom: number; left: number }) {
  return `${p.top}px ${p.right}px ${p.bottom}px ${p.left}px`;
}

export const Container = ({
  children,
  background = '',
  borderRadius = 8,
  padding = { top: 0, right: 0, bottom: 0, left: 0 },
  emailWidth = 600,
  emailHeight = 400,
  style = {},
  ...props
}: any) => {
  const {
    connectors: { connect, drag },
  } = useNode();

  let resolvedPaddingObj: { top: number; right: number; bottom: number; left: number };
  if (typeof padding === 'object' && padding !== null) {
    resolvedPaddingObj = padding;
  } else if (typeof padding === 'number') {
    resolvedPaddingObj = { top: padding, right: padding, bottom: padding, left: padding };
  } else {
    resolvedPaddingObj = { top: 0, right: 0, bottom: 0, left: 0 };
  }

  const resolvedPadding = getPaddingString(resolvedPaddingObj);

  const isEmpty = !children || (Array.isArray(children) && children.length === 0);

  return (
    <div
      {...props}
      ref={(ref) => {
        if (ref) connect(drag(ref));
      }}
      style={{
        background,
        borderRadius,
        padding: resolvedPadding,
        width: emailWidth,
        margin: '0 auto',
        minHeight: emailHeight,
        position: 'relative',
        border: '1px dashed #687182',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {isEmpty ? (
        <div
          style={{
            color: '#687182',
            opacity: 0.6,
            textAlign: 'center',
            fontSize: 14,
            fontWeight: 400,
            position: 'absolute',
            left: 0,
            right: 0,
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          Перетащите сюда элемент <br /> или готовый блок из левого меню
        </div>
      ) : (
        children
      )}
    </div>
  );
};

Container.craft = {
  props: {
    background: '',
    borderRadius: 8,
    padding: { top: 0, right: 0, bottom: 0, left: 0 },
    emailWidth: 600,
    emailHeight: 400,
    style: {},
  },
  name: 'Container',
  rules: {
    canMoveIn: () => true,
  },
};
