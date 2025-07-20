import React from 'react'
import { useNode, useEditor, Element } from '@craftjs/core'
import { Button } from '@consta/uikit/Button'
import { Text } from '@consta/uikit/Text'
import type { MjmlSocialBlockProps } from './MjmlSocialBlock.types'
import { MjmlSocialElement } from '../MjmlSocialElement'

export const MjmlSocialBlockSettings: React.FC = () => {
  const {
    actions: { setProp },
    align,
    id,
  } = useNode<MjmlSocialBlockProps>((node) => ({
    align: node.data.props.align,
    id: node.id,
  }))

  const {
    actions: { add },
    query,
  } = useEditor()

  const alignOptions = [
    { label: 'По левому краю', value: 'left' as const },
    { label: 'По центру', value: 'center' as const },
    { label: 'По правому краю', value: 'right' as const },
  ]

  return (
    <div className="space-y-6">
      <div>
        <Text view="secondary" size="s" className="mb-2 block">
          Позиционирование
        </Text>
        <div className="flex gap-2">
          {alignOptions.map((option) => (
            <Button
              key={option.value}
              view={align === option.value ? 'primary' : 'secondary'}
              size="xs"
              onClick={() =>
                setProp((props: MjmlSocialBlockProps) => (props.align = option.value))
              }
              label={
                option.value === 'left' ? '⬅' : option.value === 'center' ? '↔' : '➡'
              }
            />
          ))}
        </div>
      </div>
      <div>
        <Button
          label="Добавить иконку"
          onClick={() => {
            const nodeTree = query.parseReactElement(
              <Element
                is={MjmlSocialElement}
                href="#"
                src="https://cdn-icons-png.flaticon.com/512/174/174848.png"
                alt="New Icon"
              />,
            ).toNodeTree();

            const newNode = nodeTree?.nodes[nodeTree.rootNodeId];
            if (newNode) {
              add(newNode, id);
            }
          }}
          width="full"
        />
      </div>
    </div>
  )
}
