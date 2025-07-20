import { useNode } from '@craftjs/core';
import { MjmlSpacerSettings } from './MjmlSpacerSettings';
import type { MjmlSpacerProps } from './MjmlSpacer.types';

export const MjmlSpacer = ({ thickness, lineStyle, color }: MjmlSpacerProps) => {
  const {
    connectors: { connect, drag },
  } = useNode();
  return (
    <div
      ref={(ref: HTMLDivElement | null) => {
        if (ref) connect(drag(ref));
      }}
      style={{
        padding: '10px 0',
        width: '100%',
        borderTop: `${thickness} ${lineStyle} ${color}`,
      }}
    />
  );
};

MjmlSpacer.craft = {
  props: {
    thickness: '2px',
    lineStyle: 'dashed',
    color: '#dddddd',
  },
  related: {
    settings: MjmlSpacerSettings,
  },
  name: 'Отступ',
};
