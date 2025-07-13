import { Text } from "@consta/uikit/Text"
import { TextField } from "@consta/uikit/TextField"
import { useNode } from "@craftjs/core"

// Editor component
export const MjmlColumn = ({ children, width, ...props }: any) => {
  const { connectors: { connect, drag } } = useNode();
  return (
    <div
      {...props}
      ref={(ref: any) => {
        if (ref) {
          connect(drag(ref));
        }
      }}
      style={{
        padding: '10px',
        minHeight: '50px',
        border: '1px dashed #ccc',
        background: 'rgba(0,0,0,0.01)',
        width: width || '100%',
        flexBasis: width || '100%',
      }}
    >
      {children}
    </div>
  );
};

// Settings Panel
const MjmlColumnSettings = () => {
  const { actions: { setProp }, width } = useNode((node) => ({
    width: node.data.props.width,
  }));

  return (
    <div className="space-y-4">
      <Text view="secondary" size="s">Width</Text>
      <TextField
        value={width}
        onChange={value => setProp((props: { width: string }) => props.width = value || '100%')}
        placeholder="e.g. 50%"
      />
    </div>
  );
}

MjmlColumn.craft = {
  props: {
    width: '100%',
  },
  name: 'Column',
  related: {
    settings: MjmlColumnSettings,
  },
  rules: {
    canMoveIn: () => true,
  }
};
