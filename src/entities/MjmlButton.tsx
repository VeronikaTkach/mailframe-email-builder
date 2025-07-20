import { Button } from '@consta/uikit/Button'
import { Text as CUIText } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useNode } from '@craftjs/core'

// Editor component
export const MjmlButton = ({
  text,
  color,
  backgroundColor,
  borderRadius,
  width,
  align,
  paddingTop,
  paddingRight,
  paddingBottom,
  paddingLeft,
  ...props
}: any) => {
  const {
    connectors: { connect, drag },
  } = useNode()
  return (
    <div
      ref={(ref: any) => connect(drag(ref))}
      style={{
        textAlign: align,
        paddingTop,
        paddingRight,
        paddingBottom,
        paddingLeft,
      }}
    >
      <button
        {...props}
        style={{
          color,
          backgroundColor,
          padding: '10px 15px',
          borderRadius: borderRadius,
          border: 'none',
          width: width,
        }}
      >
        {text}
      </button>
    </div>
  )
}

// Settings Panel
const MjmlButtonSettings = () => {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({
    props: node.data.props,
  }))

  const alignOptions = [
    { label: 'По левому краю', value: 'left' },
    { label: 'По центру', value: 'center' },
    { label: 'По правому краю', value: 'right' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Текст на кнопке
        </CUIText>
        <TextField
          value={props.text}
          onChange={(value) => setProp((props: any) => (props.text = value))}
          size="s"
          className="w-full"
        />
      </div>
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Цвет текста
        </CUIText>
        <TextField
          type="color"
          value={props.color || '#ffffff'}
          onChange={(value) => setProp((props: any) => (props.color = value))}
          size="s"
          className="w-full"
        />
      </div>
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Цвет фона
        </CUIText>
        <TextField
          type="color"
          value={props.backgroundColor || '#007bff'}
          onChange={(value) => setProp((props: any) => (props.backgroundColor = value))}
          size="s"
          className="w-full"
        />
      </div>
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Радиус скругления (px)
        </CUIText>
        <TextField
          type="number"
          value={String(parseInt(props.borderRadius) || 3)}
          onChange={(value) => {
            const num = parseInt(value || '0', 10)
            setProp((props: any) => (props.borderRadius = `${num}px`))
          }}
          size="s"
          className="w-full"
        />
      </div>
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Ширина кнопки
        </CUIText>
        <TextField
          value={(props.width || 'auto').replace(/px$/, '')}
          onChange={(value) => {
            const finalValue = value || '';
            if (finalValue === '') {
              setProp((props: any) => (props.width = 'auto'));
            } else if (/^[0-9]+$/.test(finalValue)) {
              setProp((props: any) => (props.width = `${finalValue}px`));
            } else {
              setProp((props: any) => (props.width = finalValue));
            }
          }}
          size="s"
          className="w-full"
          placeholder="e.g., 100% or 150"
        />
      </div>
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Выравнивание
        </CUIText>
        <div className="flex gap-2">
          {alignOptions.map((align) => (
            <Button
              key={align.value}
              view={props.align === align.value ? 'primary' : 'secondary'}
              size="xs"
              onClick={() => setProp((props: any) => (props.align = align.value))}
              label={
                align.value === 'left'
                  ? '⬅'
                  : align.value === 'center'
                  ? '↔'
                  : '➡'
              }
            />
          ))}
        </div>
      </div>
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Внутренние отступы
        </CUIText>
        <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
          {(
            [
              { side: 'paddingTop', label: 'Верх' },
              { side: 'paddingRight', label: 'Правая' },
              { side: 'paddingBottom', label: 'Низ' },
              { side: 'paddingLeft', label: 'Левая' },
            ] as const
          ).map(({ side, label }) => (
            <div className="flex items-center space-x-1" key={side}>
              <span className="w-10">{label}</span>
              <Button
                size="xs"
                view="secondary"
                onClick={() =>
                  setProp(
                    (props: any) =>
                      (props[side] = `${
                        (parseInt(props[side], 10) || 0) - 1
                      }px`),
                  )
                }
                label="-"
              />
              <TextField
                type="number"
                value={String(parseInt(props[side], 10) || 0)}
                onChange={(value) =>
                  setProp((props: any) => (props[side] = `${value}px`))
                }
                size="xs"
                className="w-12"
              />
              <Button
                size="xs"
                view="secondary"
                onClick={() =>
                  setProp(
                    (props: any) =>
                      (props[side] = `${
                        (parseInt(props[side], 10) || 0) + 1
                      }px`),
                  )
                }
                label="+"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

MjmlButton.craft = {
  props: {
    text: 'Click me',
    backgroundColor: '#007bff',
    color: '#ffffff',
    borderRadius: '3px',
    width: 'auto',
    align: 'center',
    paddingTop: '5px',
    paddingRight: '0px',
    paddingBottom: '5px',
    paddingLeft: '0px',
  },
  name: 'Кнопка',
  related: {
    settings: MjmlButtonSettings,
  },
}