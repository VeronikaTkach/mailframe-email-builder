import { Button } from '@consta/uikit/Button'
import { Select } from '@consta/uikit/Select'
import { Text as CUIText } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useNode } from "@craftjs/core"

const TextSettings = () => {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({
    props: node.data.props,
  }));

  const fontOptions = [
    { label: 'Inter', value: 'Inter' },
    { label: 'Arial', value: 'Arial' },
    { label: 'Verdana', value: 'Verdana' },
  ];

  const alignOptions = [
    { label: 'По левому краю', value: 'left' },
    { label: 'По центру', value: 'center' },
    { label: 'По правому краю', value: 'right' },
    { label: 'По ширине', value: 'justify' },
  ];

  return (
    <div className="space-y-6">
      {/* Стиль текста */}
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Стиль текста
        </CUIText>
        <div className="flex gap-2">
          {['h1', 'h2', 'h3', 'h4', 'p'].map((tag) => (
            <Button
              key={tag}
              view={props.tag === tag ? 'primary' : 'secondary'}
              size="xs"
              onClick={() => setProp((props: any) => (props.tag = tag))}
              label={tag.toUpperCase()}
            />
          ))}
        </div>
      </div>

      {/* Шрифт */}
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Шрифт
        </CUIText>
        <Select
          items={fontOptions}
          value={fontOptions.find(f => f.value === props.fontFamily)}
          onChange={(value) => setProp((props: any) => (props.fontFamily = value?.value))}
          getItemKey={(item) => item.value}
          getItemLabel={(item) => item.label}
          size="s"
          className="w-full"
        />
      </div>

      {/* Начертание */}
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Начертание
        </CUIText>
        <div className="flex gap-2">
          <Button
            view={props.fontWeight === 'bold' ? 'primary' : 'secondary'}
            size="xs"
            onClick={() => setProp((props: any) => (props.fontWeight = props.fontWeight === 'bold' ? 'normal' : 'bold'))}
            label="B"
          />
          <Button
            view={props.fontStyle === 'italic' ? 'primary' : 'secondary'}
            size="xs"
            onClick={() => setProp((props: any) => (props.fontStyle = props.fontStyle === 'italic' ? 'normal' : 'italic'))}
            label="I"
          />
          <Button
            view={props.textDecoration === 'underline' ? 'primary' : 'secondary'}
            size="xs"
            onClick={() => setProp((props: any) => (props.textDecoration = props.textDecoration === 'underline' ? 'none' : 'underline'))}
            label="U"
          />
          <Button
            view={props.textDecoration === 'line-through' ? 'primary' : 'secondary'}
            size="xs"
            onClick={() => setProp((props: any) => (props.textDecoration = props.textDecoration === 'line-through' ? 'none' : 'line-through'))}
            label="S"
          />
        </div>
      </div>

      {/* Размер шрифта */}
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Размер шрифта
        </CUIText>
        <div className="flex items-center gap-2">
          <TextField
            type="number"
            value={String(parseInt(props.fontSize) || 14)}
            onChange={(value) => setProp((props: any) => (props.fontSize = `${value}px`))}
            size="s"
            className="w-20"
          />
          <Button
            view="secondary"
            size="xs"
            onClick={() => setProp((props: any) => (props.fontSize = `${(parseInt(props.fontSize) || 14) - 1}px`))}
            label="-"
          />
          <Button
            view="secondary"
            size="xs"
            onClick={() => setProp((props: any) => (props.fontSize = `${(parseInt(props.fontSize) || 14) + 1}px`))}
            label="+"
          />
        </div>
      </div>

      {/* Выравнивание */}
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Выравнивание
        </CUIText>
        <div className="flex gap-2">
          {alignOptions.map((align) => (
            <Button
              key={align.value}
              view={props.textAlign === align.value ? 'primary' : 'secondary'}
              size="xs"
              onClick={() => setProp((props: any) => (props.textAlign = align.value))}
              label={align.value === 'left' ? '⬅' : align.value === 'center' ? '↔' : align.value === 'right' ? '➡' : '⬌'}
            />
          ))}
        </div>
      </div>

      {/* Интервал */}
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Интервал
        </CUIText>
        <div className="flex items-center gap-2">
          <TextField
            type="number"
            step="0.1"
            value={String(parseFloat(props.lineHeight) || 1.5)}
            onChange={(value) => setProp((props: any) => (props.lineHeight = value))}
            size="s"
            className="w-20"
          />
          <Button
            view="secondary"
            size="xs"
            onClick={() => setProp((props: any) => (props.lineHeight = `${(parseFloat(props.lineHeight) || 1.5) - 0.1}`))}
            label="-"
          />
          <Button
            view="secondary"
            size="xs"
            onClick={() => setProp((props: any) => (props.lineHeight = `${(parseFloat(props.lineHeight) || 1.5) + 0.1}`))}
            label="+"
          />
        </div>
      </div>

      {/* Цвет текста */}
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Цвет текста
        </CUIText>
        <TextField
          type="color"
          value={props.color || '#33363C'}
          onChange={(value) => setProp((props: any) => (props.color = value))}
          size="s"
          className="w-full"
        />
      </div>
    </div>
  );
};

// Editor component
export const MjmlText = ({
  text,
  fontSize,
  fontFamily,
  fontWeight,
  fontStyle,
  textDecoration,
  textAlign,
  lineHeight,
  color,
  tag,
  ...props
}: any) => {
  const { connectors: { connect, drag } } = useNode();
  const Tag = tag || "p";
  return (
    <Tag
      {...props}
      ref={(ref: any) => {
        if (ref) {
          connect(drag(ref));
        }
      }}
      style={{
        fontSize: fontSize,
        fontFamily: fontFamily,
        fontWeight: fontWeight,
        fontStyle: fontStyle,
        textDecoration: textDecoration,
        textAlign: textAlign,
        lineHeight: lineHeight,
        color: color,
        padding: "5px 0",
      }}
    >
      {text}
    </Tag>
  );
};

MjmlText.craft = {
  props: {
    text: "Hi",
    fontSize: "16px",
    fontFamily: "Inter",
    fontWeight: "normal",
    fontStyle: "normal",
    textDecoration: "none",
    textAlign: "left",
    lineHeight: "1.5",
    color: "#33363C",
    tag: "p",
  },
  name: "Text",
  related: {
    settings: TextSettings,
  },
};