import React from 'react';
import { useNode } from '@craftjs/core';
import { Button } from '@consta/uikit/Button';
import { Select } from '@consta/uikit/Select';
import { Text as CUIText } from '@consta/uikit/Text';
import { TextField } from '@consta/uikit/TextField';
import type { MjmlTextProps } from './MjmlText.types';

const insertTypes = [
  {
    icon: (props: any) => (
      <svg width="18" height="18" viewBox="0 0 24 24">
        <rect width="24" height="24" fill="#d4d4d4" />
        <rect x="4" y="4" width="16" height="16" fill="#fff" stroke="#aaa" strokeWidth="1" />
        <rect x="7" y="7" width="4" height="4" fill="#eee" stroke="#aaa" strokeWidth="0.5" />
        <rect x="13" y="7" width="4" height="4" fill="#eee" stroke="#aaa" strokeWidth="0.5" />
        <rect x="7" y="13" width="4" height="4" fill="#eee" stroke="#aaa" strokeWidth="0.5" />
        <rect x="13" y="13" width="4" height="4" fill="#eee" stroke="#aaa" strokeWidth="0.5" />
      </svg>
    ),
    value: 'table',
    label: 'Таблица',
  },
  {
    icon: (props: any) => (
      <svg width="18" height="18" viewBox="0 0 24 24">
        <circle cx="7" cy="7" r="2" fill="#aaa" />
        <rect x="11" y="6" width="8" height="2" fill="#eee" />
        <circle cx="7" cy="17" r="2" fill="#aaa" />
        <rect x="11" y="16" width="8" height="2" fill="#eee" />
      </svg>
    ),
    value: 'ul',
    label: 'Список',
  },
  {
    icon: (props: any) => (
      <svg width="18" height="18" viewBox="0 0 24 24">
        <text x="5" y="9" fontSize="6" fill="#aaa">
          1.
        </text>
        <rect x="11" y="6" width="8" height="2" fill="#eee" />
        <text x="5" y="19" fontSize="6" fill="#aaa">
          2.
        </text>
        <rect x="11" y="16" width="8" height="2" fill="#eee" />
      </svg>
    ),
    value: 'ol',
    label: 'Нумерованный',
  },
];

export const MjmlTextSettings: React.FC = () => {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({
    props: node.data.props as MjmlTextProps,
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
          value={fontOptions.find((f) => f.value === props.fontFamily)}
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
            onClick={() =>
              setProp(
                (props: any) =>
                  (props.fontWeight = props.fontWeight === 'bold' ? 'normal' : 'bold'),
              )
            }
            label="B"
          />
          <Button
            view={props.fontStyle === 'italic' ? 'primary' : 'secondary'}
            size="xs"
            onClick={() =>
              setProp(
                (props: any) =>
                  (props.fontStyle = props.fontStyle === 'italic' ? 'normal' : 'italic'),
              )
            }
            label="I"
          />
          <Button
            view={props.textDecoration === 'underline' ? 'primary' : 'secondary'}
            size="xs"
            onClick={() =>
              setProp(
                (props: any) =>
                  (props.textDecoration =
                    props.textDecoration === 'underline' ? 'none' : 'underline'),
              )
            }
            label="U"
          />
          <Button
            view={props.textDecoration === 'line-through' ? 'primary' : 'secondary'}
            size="xs"
            onClick={() =>
              setProp(
                (props: any) =>
                  (props.textDecoration =
                    props.textDecoration === 'line-through' ? 'none' : 'line-through'),
              )
            }
            label="S"
          />
          <Button
            view={props.textTransform === 'uppercase' ? 'primary' : 'secondary'}
            size="xs"
            onClick={() =>
              setProp(
                (props: any) =>
                  (props.textTransform =
                    props.textTransform === 'uppercase' ? 'none' : 'uppercase'),
              )
            }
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
            onClick={() =>
              setProp(
                (props: any) => (props.fontSize = `${(parseInt(props.fontSize) || 14) - 1}px`),
              )
            }
            label="-"
          />
          <Button
            view="secondary"
            size="xs"
            onClick={() =>
              setProp(
                (props: any) => (props.fontSize = `${(parseInt(props.fontSize) || 14) + 1}px`),
              )
            }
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
          value={lineHeights.find((f) => f.value === props.lineHeight)}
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
          {(
            [
              { side: 'marginTop', label: 'Верх' },
              { side: 'marginRight', label: 'Правая' },
              { side: 'marginBottom', label: 'Низ' },
              { side: 'marginLeft', label: 'Левая' },
            ] as const
          ).map(({ side, label }) => (
            <div className="flex items-center space-x-1" key={side}>
              <span className="w-10">{label}</span>
              <Button
                size="xs"
                view="secondary"
                onClick={() =>
                  setProp((props: any) => (props[side] = (parseInt(props[side]) || 0) - 1 + 'px'))
                }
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
                onClick={() =>
                  setProp((props: any) => (props[side] = (parseInt(props[side]) || 0) + 1 + 'px'))
                }
                label="+"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
