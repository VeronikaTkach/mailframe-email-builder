import { Select } from '@consta/uikit/Select'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useNode } from '@craftjs/core'
import React from 'react'

interface MjmlSpacerProps {
  thickness: string
  lineStyle: 'solid' | 'dashed' | 'dotted'
  color: string
}

export const MjmlSpacer = ({
  thickness,
  lineStyle,
  color,
}: MjmlSpacerProps) => {
  const {
    connectors: { connect, drag },
  } = useNode()
  return (
    <div
      ref={(ref: HTMLDivElement | null) => {
        if (ref) connect(drag(ref))
      }}
      style={{
        padding: '10px 0',
        width: '100%',
        borderTop: `${thickness} ${lineStyle} ${color}`,
      }}
    />
  )
}

const MjmlSpacerSettings: React.FC = () => {
  const {
    actions: { setProp },
    thickness,
    lineStyle,
    color,
  } = useNode<MjmlSpacerProps>((node) => ({
    thickness: node.data.props.thickness,
    lineStyle: node.data.props.lineStyle,
    color: node.data.props.color,
  }))

  const lineStyleOptions = [
    { label: 'Сплошная', value: 'solid' as const },
    { label: 'Пунктирная', value: 'dashed' as const },
    { label: 'Точечная', value: 'dotted' as const },
  ]

  return (
    <div className="space-y-4">
      <div>
        <Text view="secondary" size="s" className="mb-2 block">
          Толщина (px)
        </Text>
        <TextField
          type="number"
          value={String(parseInt(thickness) || 2)}
          onChange={(value) =>
            setProp(
              (props: MjmlSpacerProps) =>
                (props.thickness = `${parseInt(value || '2')}px`),
            )
          }
          className="w-full"
        />
      </div>
      <div>
        <Text view="secondary" size="s" className="mb-2 block">
          Тип линии
        </Text>
        <Select
          items={lineStyleOptions}
          value={lineStyleOptions.find((o) => o.value === lineStyle)}
          onChange={(item) =>
            setProp(
              (props: MjmlSpacerProps) =>
                (props.lineStyle = item?.value || 'solid'),
            )
          }
          getItemKey={(item: { label: string; value: 'solid' | 'dashed' | 'dotted' }) => item.value}
          getItemLabel={(item: { label: string; value: 'solid' | 'dashed' | 'dotted' }) => item.label}
          className="w-full"
        />
      </div>
      <div>
        <Text view="secondary" size="s" className="mb-2 block">
          Цвет линии
        </Text>
        <TextField
          type="color"
          value={color}
          onChange={(value) =>
            setProp(
              (props: MjmlSpacerProps) => (props.color = value || '#dddddd'),
            )
          }
          className="w-full"
        />
      </div>
    </div>
  )
}

MjmlSpacer.craft = {
  props: {
    thickness: '2px',
    lineStyle: 'dashed',
    color: '#dddddd',
  },
  related: {
    settings: MjmlSpacerSettings,
  },
  displayName: 'MjmlSpacer',
} 