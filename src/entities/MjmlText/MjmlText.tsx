import React, { useRef } from 'react';
import { useNode } from '@craftjs/core';
import type { MjmlTextProps } from './MjmlText.types';
import { MjmlTextSettings } from './MjmlTextSettings';

export const MjmlText = ({
  text,
  tag,
  fontSize,
  fontFamily,
  fontWeight,
  fontStyle,
  textDecoration,
  textTransform,
  textAlign,
  lineHeight,
  color,
  marginTop,
  marginRight,
  marginBottom,
  marginLeft,
  ...props
}: MjmlTextProps) => {
  const {
    connectors: { connect, drag },
    setProp,
  } = useNode();
  const ref = useRef<HTMLElement>(null);

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    setProp((props: Record<string, any>) => {
      props.text = e.currentTarget.innerText;
    });
  };

  const Tag = tag || 'p';
  return (
    <Tag
      {...props}
      ref={(node: HTMLElement | null) => {
        if (node) {
          connect(drag(node));
          ref.current = node;
        }
      }}
      style={{
        fontSize,
        fontFamily,
        fontWeight,
        fontStyle,
        textDecoration,
        textAlign,
        lineHeight,
        color,
        marginTop,
        marginRight,
        marginBottom,
        marginLeft,
        padding: '5px 0',
        outline: 'none',
        cursor: 'text',
      }}
      contentEditable
      suppressContentEditableWarning
      onBlur={handleBlur}
      spellCheck={false}
    >
      {text || 'Новый текст'}
    </Tag>
  );
};

MjmlText.craft = {
  props: {
    text: 'Введите текст...',
    tag: 'p',
    fontSize: '14px',
    fontFamily: 'Inter',
    fontWeight: 'normal',
    fontStyle: 'normal',
    textDecoration: 'none',
    textTransform: 'none',
    textAlign: 'left',
    lineHeight: '1.5',
    color: '#33363C',
    marginTop: '0px',
    marginRight: '0px',
    marginBottom: '0px',
    marginLeft: '0px',
  },
  name: 'Текст',
  related: {
    settings: MjmlTextSettings,
  },
};
