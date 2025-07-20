import { useNode } from '@craftjs/core'
import { MjmlButtonSettings } from './MjmlButtonSettings'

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