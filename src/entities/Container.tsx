import { useNode } from '@craftjs/core';
import React from 'react';

export const Container = ({
  children,
  background = '',
  borderRadius = 8,
  padding = 20,
  emailWidth = 600,
  emailHeight = 400,
  style = {},
  ...props
}: any) => {
  const {
    connectors: { connect, drag },
  } = useNode();

  // Проверка: есть ли дети?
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
        padding,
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
    padding: 20,
    emailWidth: 600,
    emailHeight: 400,
    style: {},
  },
  name: 'Container',
  rules: {
    canMoveIn: () => true,
  },
};
