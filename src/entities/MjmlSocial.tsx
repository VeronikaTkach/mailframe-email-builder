import { Button } from '@consta/uikit/Button'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import type { UserComponent } from '@craftjs/core'
import { Element, useEditor, useNode } from '@craftjs/core'
import React from 'react'

// ЭЛЕМЕНТ - ИКОНКА
// Этот компонент будет отдельно добавлен в Toolbox
interface MjmlSocialElementProps {
  href: string
  src: string
  alt: string
}

export const MjmlSocialElement: UserComponent<MjmlSocialElementProps> = ({
  href,
  src,
  alt,
}) => {
  const {
    connectors: { connect, drag },
  } = useNode()
  return (
    <a
      ref={(ref: any) => connect(drag(ref))}
      href={href}
      target="_blank"
      style={{ display: 'inline-block' }}
    >
      <img src={src} alt={alt} style={{ width: '32px' }} />
    </a>
  )
}

const MjmlSocialElementSettings = () => {
  const {
    actions: { setProp },
    href,
    src,
    alt,
  } = useNode<MjmlSocialElementProps>((node) => ({
    href: node.data.props.href,
    src: node.data.props.src,
    alt: node.data.props.alt,
  }))

  return (
    <div className="space-y-4">
      <div>
        <Text view="secondary" size="s" className="mb-2 block">
          Ссылка для перехода
        </Text>
        <TextField
          value={href}
          onChange={(value) =>
            setProp((props: MjmlSocialElementProps) => (props.href = value || '#'))
          }
        />
      </div>
      <div>
        <Text view="secondary" size="s" className="mb-2 block">
          Ссылка на иконку (URL)
        </Text>
        <TextField
          value={src}
          onChange={(value) =>
            setProp((props: MjmlSocialElementProps) => (props.src = value || ''))
          }
        />
      </div>
      <div>
        <Text view="secondary" size="s" className="mb-2 block">
          Альтернативный текст
        </Text>
        <TextField
          value={alt}
          onChange={(value) =>
            setProp((props: MjmlSocialElementProps) => (props.alt = value || ''))
          }
        />
      </div>
    </div>
  )
}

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
}

// БЛОК - КОНТЕЙНЕР ДЛЯ ИКОНОК
interface MjmlSocialBlockProps {
  align: 'left' | 'center' | 'right'
  children?: React.ReactNode
}

export const MjmlSocialBlock: UserComponent<MjmlSocialBlockProps> = ({
  align,
  children,
  ...props
}) => {
  const {
    connectors: { connect, drag },
  } = useNode()

  const justifyContent =
    align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center'

  return (
    <div
      {...props}
      ref={(ref: any) => connect(drag(ref))}
      style={{
        display: 'flex',
        justifyContent,
        gap: '10px',
        padding: '10px 0',
        minHeight: '40px',
        border: '1px dashed #ccc',
      }}
    >
      {children}
    </div>
  )
}

const MjmlSocialBlockSettings = () => {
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
            add(nodeTree.nodes[nodeTree.rootNodeId], id)
          }}
          width="full"
        />
      </div>
    </div>
  )
}

MjmlSocialBlock.craft = {
  props: {
    align: 'center',
  },
  related: {
    settings: MjmlSocialBlockSettings,
  },
  displayName: 'Блок соцсетей',
  rules: {
    canMoveIn: (nodes) =>
      nodes.every((node) => node.data.type === MjmlSocialElement),
  },
} 