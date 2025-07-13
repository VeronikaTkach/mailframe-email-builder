import { Button } from "@consta/uikit/Button";
import { Text } from "@consta/uikit/Text";
import { Element, useNode } from "@craftjs/core";
import { MjmlColumn } from "./MjmlColumn";

// Editor component
export const MjmlSection = ({ children, numberOfColumns, ...props }: any) => {
  const { connectors: { connect } } = useNode();

  return (
    <div
      {...props}
      ref={(ref) => { if (ref) connect(ref); }}
      style={{
        padding: '10px',
        margin: '10px 0',
        border: '1px dashed #999',
        background: 'rgba(0,0,0,0.03)',
        display: 'flex',
        gap: '10px',
        minHeight: '100px',
      }}
    >
      {numberOfColumns ? [...Array(numberOfColumns)].map((_, i) => (
        <Element key={i} id={`column-${i}-${Math.random().toString(36).substring(7)}`} is={MjmlColumn} canvas />
      )) : children}
    </div>
  );
};

// Settings Panel
const MjmlSectionSettings = () => {
  const { actions: { setProp }, numberOfColumns } = useNode((node) => ({
    numberOfColumns: node.data.props.numberOfColumns,
  }));

  return (
    <div className="space-y-4">
      <Text view="secondary" size="s">Columns</Text>
      <div className="flex space-x-2">
        <Button size="xs" label="2 Columns" onClick={() => setProp((props: { numberOfColumns: number }) => props.numberOfColumns = 2)} />
        <Button size="xs" label="3 Columns" onClick={() => setProp((props: { numberOfColumns: number }) => props.numberOfColumns = 3)} />
        <Button size="xs" label="Reset" onClick={() => setProp((props: { numberOfColumns: number | undefined }) => props.numberOfColumns = undefined)} />
      </div>
    </div>
  );
}

MjmlSection.craft = {
  props: {
    padding: '20px',
    numberOfColumns: 2, // По умолчанию 2 колонки
  },
  name: 'Section',
  related: {
    settings: MjmlSectionSettings,
  },
  rules: {
    canMoveIn: () => true, // Разрешаем помещать любые элементы
  }
};
