import React from 'react'

import { Container } from '../../entities/Container'
import { MjmlButton } from '../../entities/MjmlButton'
import { MjmlColumn } from '../../entities/MjmlColumn'
import { MjmlImage } from '../../entities/MjmlImage'
import { MjmlSection } from '../../entities/MjmlSection/MjmlSection'
import { MjmlSocialBlock } from '../../entities/MjmlSocialElement/MjmlSocialElement'
import { MjmlSpacer } from '../../entities/MjmlSpacer/MjmlSpacer'
import { MjmlText } from '../../entities/MjmlText/MjmlText'
import { MjmlWrapper } from '../../entities/MjmlWrapper/MjmlWrapper'

export const components = {
  Container,
  MjmlButton,
  MjmlColumn,
  MjmlImage,
  MjmlSection,
  MjmlSocialBlock,
  MjmlSpacer,
  MjmlText,
  MjmlWrapper,
};

export type NodeData = {
  type: { resolvedName: string };
  isCanvas?: boolean;
  props: Record<string, unknown>;
  displayName: string;
  custom?: Record<string, unknown>;
  hidden?: boolean;
  nodes: NodeData[];
  linkedNodes?: Record<string, string>;
};

export const jsonToElement = (
  nodeData: NodeData,
): React.ReactElement | null => {
  const {
    type: { resolvedName },
    props,
    nodes,
  } = nodeData;

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  const Component = components[resolvedName];

  if (!Component) {
    return null;
  }

  const children = nodes.map(jsonToElement).filter(Boolean);

  return React.createElement(Component, props, ...children);
}; 