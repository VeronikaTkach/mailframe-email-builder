import React from 'react';
import type { UserComponent } from '@craftjs/core';
import { useNode } from '@craftjs/core';
import type { MjmlSocialElementProps } from './MjmlSocialElement.types';
import { MjmlSocialElementSettings } from './MjmlSocialElementSettings';

export const MjmlSocialElement: UserComponent<MjmlSocialElementProps> = ({ href, src, alt }) => {
  const {
    connectors: { connect, drag },
  } = useNode();
  return (
    <a
      ref={(ref: any) => connect(drag(ref))}
      href={href}
      target="_blank"
      style={{ display: 'inline-block' }}
    >
      <img src={src} alt={alt} style={{ width: '32px' }} />
    </a>
  );
};

MjmlSocialElement.craft = {
  props: {
    href: '#',
    src: 'https://cdn-icons-png.flaticon.com/512/174/174848.png',
    alt: 'Social Icon',
  },
  displayName: 'Иконка соцсети',
  related: {
    settings: MjmlSocialElementSettings,
  },
};
