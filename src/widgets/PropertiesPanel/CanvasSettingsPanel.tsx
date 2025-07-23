import React, { useEffect, useState } from 'react';
import { Text } from '@consta/uikit/Text';
import { Switch } from '@consta/uikit/Switch';
import { Button } from '@consta/uikit/Button';
import { IconUpload } from '@consta/icons/IconUpload';
import { IconAdd } from '@consta/icons/IconAdd';
import { IconRemove } from '@consta/icons/IconRemove';
import { useEditor } from '@craftjs/core';
import { Select } from '@consta/uikit/Select';

function isValidHex(str: string) {
  return /^#[0-9a-fA-F]{6}$/.test(str);
}

type WidthOption = { value: number; label: string };

const widthOptions: WidthOption[] = [300, 400, 500, 600, 700, 800, 900].map((v) => ({
  value: v,
  label: `${v}px`,
}));

export const CanvasSettingsPanel: React.FC = () => {
  // Получаем actions и prop-ы root-элемента
  const { rootNode } = useEditor((state) => {
    const entry = Object.entries(state.nodes).find(
      ([, node]: any) => node.data?.name === 'Container' && !node.data?.parent,
    );
    return { rootNode: entry ? entry[1] : undefined };
  });

  // Локальные значения для input[type=text]
  const [bgInput, setBgInput] = useState('#FFFFFF');
  const [linkInput, setLinkInput] = useState('#33363C');
  const { actions } = useEditor();
  // Получаем текущие props из rootNode
  // Извлекаем параметры
  const props = rootNode?.data?.props || {};
  const background = props.background || '#FFFFFF';
  const hasBgImage = props.hasBgImage || false;
  const bgImage = props.bgImage || null;
  const emailWidth = props.emailWidth || 730;
  const borderRadius = props.borderRadius || 8;
  const padding = props.padding || { top: 0, right: 0, bottom: 0, left: 0 };
  const underlineLinks = props.underlineLinks ?? true;
  const linkColor = props.linkColor || '#33363C';

  // Синхронизация с инпутами
  useEffect(() => setBgInput(background), [background]);
  useEffect(() => setLinkInput(linkColor), [linkColor]);

  // --- Handlers ---

  const updateProps = (partial: any) => {
    if (!rootNode?.id) return;
    actions.setProp(rootNode.id, (props: any) => {
      Object.assign(props, partial);
    });
  };

  // Цвет фона
  const handleSetBackground = (value: string) => {
    updateProps({ background: value });
  };

  // Ширина письма
  const handleSetWidth = (value: number) => {
    updateProps({ emailWidth: Math.max(320, Math.min(900, value)) });
  };

  // Border radius
  const handleSetBorderRadius = (value: number) => {
    updateProps({ borderRadius: Math.max(0, Math.min(50, value)) });
  };

  // Padding
  const handleSetPadding = (side: keyof typeof padding, value: number) => {
    const nextPadding = { ...padding, [side]: Math.max(0, value) };
    updateProps({ padding: nextPadding });
  };

  // BgImage (bool)
  const handleSetHasBgImage = (checked: boolean) => {
    if (checked) updateProps({ hasBgImage: true });
    else updateProps({ hasBgImage: false, bgImage: null });
  };

  // BgImage (file)
  const handleBgImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    updateProps({ bgImage: file, hasBgImage: !!file });
  };

  // BgImage сброс
  const handleResetBgImage = () => {
    updateProps({ bgImage: null, hasBgImage: false });
  };

  // Подчеркивание ссылок
  const handleSetUnderlineLinks = (checked: boolean) => {
    updateProps({ underlineLinks: checked });
  };

  // Цвет ссылки
  const handleSetLinkColor = (value: string) => {
    updateProps({ linkColor: value });
  };

  if (!rootNode) {
    return <div>Canvas не найден</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Цвет фона */}
      <div>
        <div className="flex items-center justify-between">
          <Text size="s" view="primary" weight="light">
            Цвет фона
          </Text>
          <div className="flex items-center bg-[#F3F5F7] rounded-lg px-3 py-2 gap-2">
            <input
              type="color"
              value={isValidHex(bgInput) ? bgInput : '#ffffff'}
              onChange={(e) => {
                handleSetBackground(e.target.value);
                setBgInput(e.target.value);
              }}
              className="w-6 h-6 p-0 border-none rounded bg-transparent"
            />
            <input
              type="text"
              value={bgInput}
              onChange={(e) => setBgInput(e.target.value)}
              onBlur={() => {
                if (isValidHex(bgInput)) handleSetBackground(bgInput);
                else setBgInput(background);
              }}
              className="w-20 bg-transparent border-none text-sm font-medium text-[#23272F] focus:outline-none"
              maxLength={7}
            />
          </div>
        </div>
      </div>

      {/* Фоновое изображение */}
      <div>
        <div className="flex items-center justify-between">
          <Text size="s" view="primary" weight="light">
            Фоновое изображение
          </Text>
          <Switch
            checked={hasBgImage}
            onChange={(e) => handleSetHasBgImage(e.target.checked)}
            size="xs"
            view="primary"
          />
        </div>
        {hasBgImage && (
          <div className="mt-2 border border-dashed border-[#6b7c93] rounded-lg p-4 flex flex-col items-center">
            <IconUpload size="l" className="text-[#6b7c93] mb-2" />
            <Text size="s" view="secondary" className="text-center mb-1">
              Перетащите сюда файл для загрузки
            </Text>
            <Text size="xs" view="secondary" className="text-center mb-3">
              Поддерживаемые форматы: PNG, TIFF, JPG. Подходят файлы до 1,5 МБ.
            </Text>
            <label>
              <Button
                size="s"
                view="primary"
                label="Выбрать файлы"
                iconLeft={IconUpload}
                as="span"
                className="mb-2"
              />
              <input
                type="file"
                accept="image/png,image/jpeg,image/tiff"
                className="hidden"
                onChange={handleBgImageChange}
              />
            </label>
            {bgImage && (
              <div className="mt-2 flex items-center gap-2">
                <Text size="xs" view="secondary">
                  {bgImage.name}
                </Text>
                <Button size="xs" view="clear" label="Удалить" onClick={handleResetBgImage} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Ширина письма */}
      <div className="flex items-center justify-between">
        <Text size="s" view="primary" weight="light">
          Ширина письма
        </Text>
        <div className="flex items-center">
          {/* сам селект */}
          <div className="flex border border-[#F3F5F7] rounded-lg">
            <input
              readOnly
              value={emailWidth}
              className="
              w-12 h-8
              bg-[#F3F5F7] rounded-lg
              text-center text-sm font-medium
              border-none
              -mr-2
              focus:outline-none focus:ring-0
            "
            />
            <Select<WidthOption>
              size="s"
              view="clear"
              className="w-20 bg-[#F3F5F7] rounded-lg"
              items={widthOptions}
              value={widthOptions.find((o) => o.value === emailWidth) || null}
              onChange={(selected) => {
                if (selected) handleSetWidth(selected.value);
              }}
              getItemKey={(item) => String(item.value)}
              getItemLabel={(item) => item.label}
            />
          </div>

          {/* минус */}
          <Button
            size="m"
            view="clear"
            label="−"
            onClick={() => handleSetWidth(emailWidth - 100)}
          />
          {/* плюс */}
          <Button
            size="m"
            view="clear"
            label="+"
            onClick={() => handleSetWidth(emailWidth + 100)}
          />
        </div>
      </div>

      {/* Border radius */}
      {/* <div>
        <Text size="xs" view="secondary" className="mb-1 block">
          Скругление
        </Text>
        <div className="flex items-center space-x-2">
          <Button
            size="xs"
            iconLeft={IconRemove}
            view="clear"
            onClick={() => handleSetBorderRadius(borderRadius - 2)}
          />
          <input
            type="number"
            value={borderRadius}
            min={0}
            max={50}
            onChange={(e) => handleSetBorderRadius(Number(e.target.value))}
            className="border px-2 py-1 w-16 text-center rounded text-xs"
          />
          <span className="text-xs">px</span>
          <Button
            size="xs"
            iconLeft={IconAdd}
            view="clear"
            onClick={() => handleSetBorderRadius(borderRadius + 2)}
          />
        </div>
      </div> */}

      {/* Отступы */}
      <div>
        <Text size="s" className="mb-2" view="primary" weight="light">
          Отступы
        </Text>
        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
          {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
            <div key={side} className="flex flex-col items-start">
              <Text size="s" view="primary" weight="light" className="mb-1 capitalize">
                {side === 'top'
                  ? 'Верх'
                  : side === 'right'
                    ? 'Правая'
                    : side === 'bottom'
                      ? 'Низ'
                      : 'Левая'}
              </Text>
              <div className="flex items-center">
                <Button
                  size="m"
                  view="clear"
                  label="−"
                  onClick={() => handleSetPadding(side, padding[side] - 1)}
                />
                <input
                  type="number"
                  value={padding[side]}
                  min={0}
                  onChange={(e) => handleSetPadding(side, Number(e.target.value))}
                  className="w-12 h-8 bg-[#F3F5F7] rounded text-center text-sm font-medium border-none"
                  style={{ appearance: 'textfield' }}
                />
                <Button
                  size="m"
                  view="clear"
                  label="+"
                  onClick={() => handleSetPadding(side, padding[side] + 1)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Подчеркивание ссылок */}
      <div className="flex items-center justify-between">
        <Text size="s" view="primary" weight="light">
          Подчеркивание ссылок
        </Text>
        <Switch
          checked={underlineLinks}
          onChange={(e) => handleSetUnderlineLinks(e.target.checked)}
          size="m"
          view="primary"
        />
      </div>

      {/* Цвет ссылки */}
      <div className="flex items-center justify-between">
        <Text size="s" view="primary" weight="light">
          Цвет ссылки
        </Text>
        <div className="flex items-center bg-[#F3F5F7] rounded-lg px-3 py-2 gap-2">
          <input
            type="color"
            value={isValidHex(linkInput) ? linkInput : '#33363C'}
            onChange={(e) => {
              handleSetLinkColor(e.target.value);
              setLinkInput(e.target.value);
            }}
            className="w-6 h-6 p-0 border-none rounded bg-transparent"
          />
          <input
            type="text"
            value={linkInput}
            onChange={(e) => setLinkInput(e.target.value)}
            onBlur={() => {
              if (isValidHex(linkInput)) handleSetLinkColor(linkInput);
              else setLinkInput(linkColor);
            }}
            className="w-20 bg-transparent border-none text-sm font-medium text-[#23272F] focus:outline-none"
            maxLength={7}
          />
        </div>
      </div>
    </div>
  );
};
