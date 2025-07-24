// MjmlButtonSettings.tsx
import { useNode } from '@craftjs/core';
import { Button } from '@consta/uikit/Button';
import { Text as CUIText } from '@consta/uikit/Text';
import { TextField } from '@consta/uikit/TextField';
import { IconAlignBlocksLeft } from '@consta/icons/IconAlignBlocksLeft';
import { IconCardsCompact } from '@consta/icons/IconCardsCompact';
import { IconAlignBlocksRight } from '@consta/icons/IconAlignBlocksRight';

export const MjmlButtonSettings: React.FC = () => {
  const {
    actions: { setProp },
    props,
  } = useNode((node) => ({
    props: node.data.props,
  }));

  const alignOptions = [
    { Icon: IconAlignBlocksLeft, value: 'left' },
    { Icon: IconCardsCompact, value: 'center' },
    { Icon: IconAlignBlocksRight, value: 'right' },
  ] as const;

  return (
    <div className="space-y-4">
      {/* Текст кнопки */}
      <div className="flex items-center justify-between">
        <CUIText size="s" view="primary" weight="light" className="w-[150px] truncate">
          Текст кнопки
        </CUIText>
        <TextField
          value={props.text}
          onChange={(value) => setProp((p: any) => (p.text = value))}
          size="s"
          view="clear"
          className="bg-[#F3F5F7] rounded-lg pl-[15px]"
        />
      </div>

      {/* URL */}
      <div className="flex items-center justify-between">
        <CUIText size="s" view="primary" weight="light" className="w-[80px] truncate">
          URL <span className="text-red-500">*</span>
        </CUIText>
        <TextField
          value={props.url}
          onChange={(value) => setProp((p: any) => (p.url = value))}
          size="s"
          view="clear"
          className="bg-[#F3F5F7] rounded-lg pl-[15px]"
          placeholder="Введите ссылку"
        />
      </div>

      {/* Цвет текста */}
      <div className="flex items-center justify-between">
        <CUIText size="s" view="primary" weight="light" className="w-[100px] truncate">
          Цвет текста
        </CUIText>
        <div className="flex items-center bg-[#F3F5F7] rounded-lg px-3 py-2 gap-2">
          <input
            type="color"
            value={props.color || '#ffffff'}
            onChange={(e) => setProp((p: any) => (p.color = e.target.value))}
            className="w-6 h-6 p-0 border-none rounded bg-transparent"
          />
          <input
            type="text"
            readOnly
            value={props.color || '#ffffff'}
            className="w-20 bg-transparent border-none text-sm font-light text-[#23272F] focus:outline-none"
          />
        </div>
      </div>

      {/* Цвет фона */}
      <div className="flex items-center justify-between">
        <CUIText size="s" view="primary" weight="light" className="w-[80px] truncate">
          Цвет фона
        </CUIText>
        <div className="flex items-center bg-[#F3F5F7] rounded-lg px-3 py-2 gap-2">
          <input
            type="color"
            value={props.backgroundColor || '#007bff'}
            onChange={(e) => setProp((p: any) => (p.backgroundColor = e.target.value))}
            className="w-6 h-6 p-0 border-none rounded bg-transparent"
          />
          <input
            type="text"
            readOnly
            value={props.backgroundColor || '#007bff'}
            className="w-20 bg-transparent border-none text-sm font-light text-[#23272F] focus:outline-none"
          />
        </div>
      </div>

      {/* Скругление углов */}
      <div className="flex items-center justify-between">
        {/* Меньше отступа mb-3, т.к. подпись и контролы в одной строке */}
        <CUIText size="s" view="primary" weight="light" className="w-[160px] truncate">
          Скругление углов
        </CUIText>

        <div className="flex items-center">
          <Button
            size="m"
            view="clear"
            label="−"
            onClick={() =>
              setProp((p: any) => {
                const v = parseInt(p.borderRadius, 10) || 0;
                p.borderRadius = `${Math.max(0, v - 1)}px`;
              })
            }
          />

          <input
            type="number"
            value={String(parseInt(props.borderRadius, 10) || 0)}
            onChange={(e) => {
              const n = parseInt(e.target.value || '0', 10);
              setProp((p: any) => (p.borderRadius = `${n}px`));
            }}
            className="
        w-16 h-8 
        bg-[#F3F5F7] rounded-lg 
        text-center text-sm font-light 
        border-none
        focus:outline-none
        appearance-textfield
      "
          />

          <Button
            size="m"
            view="clear"
            label="+"
            onClick={() =>
              setProp((p: any) => {
                const v = parseInt(p.borderRadius, 10) || 0;
                p.borderRadius = `${v + 1}px`;
              })
            }
          />
        </div>
      </div>

      {/* Размер кнопки */}
      <div className="space-y-3">
        <CUIText size="s" view="primary" weight="light" className="w-[160px] truncate">
          Размер кнопки
        </CUIText>
        <div className="flex items-center gap-6">
          {/* ширина */}
          <div className="flex-col items-center gap-2">
            <CUIText size="s" view="primary" weight="light" className="truncate">
              Ширина
            </CUIText>
            <div className="flex items-center">
              <Button
                size="m"
                view="clear"
                onClick={() => {
                  const v = parseInt(props.width, 10) || 0;
                  setProp((p: any) => (p.width = `${v - 1}px`));
                }}
                label="−"
              />
              <TextField
                type="text"
                value={(props.width || 'auto').replace(/px$/, '')}
                onChange={(value) => {
                  const n = value.replace(/[^0-9]/g, '');
                  setProp((p: any) => (p.width = n ? `${n}px` : 'auto'));
                }}
                size="s"
                style={{ width: '46px' }}
              />
              <Button
                size="m"
                view="clear"
                onClick={() => {
                  const v = parseInt(props.width, 10) || 0;
                  setProp((p: any) => (p.width = `${v + 1}px`));
                }}
                label="+"
              />
            </div>
          </div>
          {/* высота */}
          <div className="flex-col items-center gap-2">
            <CUIText size="s" view="primary" weight="light" className="truncate">
              Высота
            </CUIText>
            <div className="flex items-center">
              <Button
                size="m"
                view="clear"
                onClick={() => {
                  const v = parseInt(props.height, 10) || 0;
                  setProp((p: any) => (p.height = `${v - 1}px`));
                }}
                label="−"
              />
              <TextField
                type="text"
                value={(props.height || 'auto').replace(/px$/, '')}
                onChange={(value) => {
                  const n = value.replace(/[^0-9]/g, '');
                  setProp((p: any) => (p.height = n ? `${n}px` : 'auto'));
                }}
                size="s"
                style={{ width: '46px' }}
              />
              <Button
                size="m"
                view="clear"
                onClick={() => {
                  const v = parseInt(props.height, 10) || 0;
                  setProp((p: any) => (p.height = `${v + 1}px`));
                }}
                label="+"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Выравнивание */}
      <div className="flex justify-between gap-2">
        <CUIText size="s" view="primary" weight="light" className="truncate">
          Выравнивание
        </CUIText>
        <div className="flex gap-2">
          {alignOptions.map(({ Icon, value }) => (
            <Button
              key={value}
              size="s"
              view={props.align === value ? 'primary' : 'ghost'}
              iconLeft={Icon}
              onClick={() =>
                setProp((p: any) => {
                  p.align = value;
                })
              }
            />
          ))}
        </div>
      </div>

      {/* Внешние отступы */}
      <div className="space-y-3">
        <CUIText size="s" view="primary" weight="light" className="truncate">
          Внешние отступы
        </CUIText>
        <div className="flex">
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
            {(
              [
                { side: 'paddingTop', label: 'Верх' },
                { side: 'paddingRight', label: 'Правая' },
                { side: 'paddingBottom', label: 'Низ' },
                { side: 'paddingLeft', label: 'Левая' },
              ] as const
            ).map(({ side, label }) => (
              <div key={side} className="flex-col items-center gap-2">
                <CUIText size="s" view="primary" weight="light" className="w-8">
                  {label}
                </CUIText>
                <div className="flex items-center">
                  <Button
                    size="m"
                    view="clear"
                    onClick={() => {
                      const v = parseInt(props[side], 10) || 0;
                      setProp((p: any) => (p[side] = `${v - 1}px`));
                    }}
                    label="−"
                  />
                  <TextField
                    type="number"
                    value={parseInt(props[side], 10) || 0}
                    onChange={(value) => setProp((p: any) => (p[side] = `${value}px`))}
                    size="s"
                    style={{ width: '40px' }}
                  />
                  <Button
                    size="m"
                    view="clear"
                    onClick={() => {
                      const v = parseInt(props[side], 10) || 0;
                      setProp((p: any) => (p[side] = `${v + 1}px`));
                    }}
                    label="+"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
