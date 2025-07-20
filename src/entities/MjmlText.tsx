import { IconList } from "@consta/icons/IconList"
import { IconListNumbered } from "@consta/icons/IconListNumbered"
import { IconTable } from "@consta/icons/IconTable"
import { Button } from '@consta/uikit/Button'
import { Select } from '@consta/uikit/Select'
import { Text as CUIText } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useNode } from "@craftjs/core"
import { useRef } from 'react'

const insertTypes = [
  {
    icon: (props: any) => <IconTable {...props} />,
    value: 'table',
    label: 'Таблица',
  },
  {
    icon: (props: any) => <IconList {...props} />,
    value: 'ul',
    label: 'Список',
  },
  {
    icon: (props: any) => <IconListNumbered {...props} />,
    value: 'ol',
    label: 'Нумерованный',
  },
];

export const TextSettings: React.FC = () => {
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
    { label: '⬅', value: 'left' },
    { label: '↔', value: 'center' },
    { label: '➡', value: 'right' },
    { label: '⬌', value: 'justify' },
  ];

  const lineHeights = [
    { label: '1', value: '1' },
    { label: '1.15', value: '1.15' },
    { label: '1.5', value: '1.5' },
    { label: '2', value: '2' },
  ];

  return (
    <div className="space-y-6">
      {/* Стиль текста */}
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Стиль текста
        </CUIText>
        <div className="flex gap-2">
          {[
            { tag: 'h1', label: 'H1' },
            { tag: 'h2', label: 'H2' },
            { tag: 'h3', label: 'H3' },
            { tag: 'h4', label: 'H4' },
            { tag: 'p', label: 'Aa' },
          ].map(({ tag, label }) => (
            <Button
              key={tag}
              view={props.tag === tag ? 'primary' : 'secondary'}
              size="xs"
              onClick={() => setProp((props: any) => (props.tag = tag))}
              label={label}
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
          <Button
            view={props.textTransform === 'uppercase' ? 'primary' : 'secondary'}
            size="xs"
            onClick={() => setProp((props: any) => (props.textTransform = props.textTransform === 'uppercase' ? 'none' : 'uppercase'))}
            label="T"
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
              label={align.label}
              title={align.value}
            />
          ))}
        </div>
      </div>

      {/* Интервал */}
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Интервал
        </CUIText>
        <Select
          items={lineHeights}
          value={lineHeights.find(f => f.value === props.lineHeight)}
          onChange={(value) => setProp((props: any) => (props.lineHeight = value?.value))}
          getItemKey={(item) => item.value}
          getItemLabel={(item) => item.label}
          size="s"
          className="w-full"
        />
      </div>

      {/* Вставка */}
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Вставка
        </CUIText>
        <div className="flex gap-2">
          {insertTypes.map((item) => (
            <Button
              key={item.value}
              view={props.insertType === item.value ? 'primary' : 'secondary'}
              size="xs"
              iconLeft={item.icon}
              onClick={() => setProp((props: any) => (props.insertType = item.value))}
              aria-label={item.label}
            />
          ))}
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

      {/* Внешние отступы */}
      <div>
        <CUIText size="s" weight="medium" className="block mb-3">
          Внешние отступы
        </CUIText>
        <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
          {([
            { side: 'marginTop', label: 'Верх' },
            { side: 'marginRight', label: 'Правая' },
            { side: 'marginBottom', label: 'Низ' },
            { side: 'marginLeft', label: 'Левая' }
          ] as const).map(({ side, label }) => (
            <div className="flex items-center space-x-1" key={side}>
              <span className="w-10">{label}</span>
              <Button
                size="xs"
                view="secondary"
                onClick={() => setProp((props: any) => (props[side] = ((parseInt(props[side]) || 0) - 1) + 'px'))}
                label="-"
              />
              <TextField
                type="number"
                value={String(parseInt(props[side]) || 0)}
                onChange={(value) => setProp((props: any) => (props[side] = value + 'px'))}
                size="xs"
                className="w-12"
              />
              <Button
                size="xs"
                view="secondary"
                onClick={() => setProp((props: any) => (props[side] = ((parseInt(props[side]) || 0) + 1) + 'px'))}
                label="+"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


// Editor component
export interface MjmlTextProps {
  text: string;
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'p';
  fontSize: string;
  fontFamily: string;
  fontWeight: 'normal' | 'bold';
  fontStyle: 'normal' | 'italic';
  textDecoration: 'none' | 'underline' | 'line-through';
  textTransform: 'none' | 'uppercase';
  textAlign: 'left' | 'center' | 'right' | 'justify';
  lineHeight: string;
  color: string;
  marginTop: string;
  marginRight: string;
  marginBottom: string;
  marginLeft: string;
}

export const MjmlText = ({
  text,
  tag,
  fontSize,
  fontFamily,
  fontWeight,
  fontStyle,
  textDecoration,
  textTransform,
  textAlign,
  lineHeight,
  color,
  marginTop,
  marginRight,
  marginBottom,
  marginLeft,
  ...props
}: any) => {
  const { connectors: { connect, drag }, setProp } = useNode();
  const ref = useRef<HTMLElement>(null);

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    setProp((props: any) => {
      props.text = e.currentTarget.innerText;
    });
  };

  const Tag = tag || "p";
  return (
    <Tag
      {...props}
      ref={(node: HTMLElement | null) => {
        if (node) {
          connect(drag(node));
          ref.current = node;
        }
      }}
      style={{
        fontSize,
        fontFamily,
        fontWeight,
        fontStyle,
        textDecoration,
        textAlign,
        lineHeight,
        color,
        padding: "5px 0",
        outline: "none",
        cursor: "text",
      }}
      contentEditable
      suppressContentEditableWarning
      onBlur={handleBlur}
      spellCheck={false}
    >
      {text || "Новый текст"}
    </Tag>
  );
};

MjmlText.craft = {
  props: {
    text: "Введите текст...",
    tag: "p",
    fontSize: "14px",
    fontFamily: "Inter",
    fontWeight: "normal",
    fontStyle: "normal",
    textDecoration: "none",
    textTransform: "none",
    textAlign: "left",
    lineHeight: "1.5",
    color: "#33363C",
    marginTop: "0px",
    marginRight: "0px",
    marginBottom: "0px",
    marginLeft: "0px",
  },
  name: "Текст",
  related: {
    settings: TextSettings
  },
};
