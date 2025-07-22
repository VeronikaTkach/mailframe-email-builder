import React, { useEffect, useState } from 'react';
import { Text } from '@consta/uikit/Text';
import { Switch } from '@consta/uikit/Switch';
import { Button } from '@consta/uikit/Button';
import { IconUpload } from '@consta/icons/IconUpload';
import { IconAdd } from '@consta/icons/IconAdd';
import { IconRemove } from '@consta/icons/IconRemove';
import { useEditor } from '@craftjs/core';

function isValidHex(str: string) {
  return /^#[0-9a-fA-F]{6}$/.test(str);
}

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

  // Получаем текущие props из rootNode
  const props = rootNode?.data?.props || {};

  const { actions } = useEditor();

  // Извлекаем параметры
  const background = props.background || '#FFFFFF';
  const emailWidth = props.emailWidth || 730;
  const borderRadius = props.borderRadius || 8;
  const padding = props.padding || { top: 0, right: 0, bottom: 0, left: 0 };
  const hasBgImage = props.hasBgImage || false;
  const bgImage = props.bgImage || null;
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
    <div className="space-y-5">
      {/* Цвет фона */}
      <div>
        <Text size="xs" view="secondary" className="mb-1 block">
          Цвет фона
        </Text>
        <div className="flex items-center space-x-3">
          <input
            type="color"
            value={isValidHex(bgInput) ? bgInput : '#ffffff'}
            onChange={(e) => {
              handleSetBackground(e.target.value);
              setBgInput(e.target.value);
            }}
            className="w-7 h-7 border rounded"
          />
          <input
            type="text"
            value={bgInput}
            onChange={(e) => setBgInput(e.target.value)}
            onBlur={() => {
              if (isValidHex(bgInput)) handleSetBackground(bgInput);
              else setBgInput(background);
            }}
            className="border px-2 py-1 w-24 text-xs rounded"
            maxLength={7}
          />
        </div>
      </div>

      {/* Фоновое изображение */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <Text size="xs" view="secondary">
            Фоновое изображение
          </Text>
          <Switch
            checked={hasBgImage}
            onChange={(e) => handleSetHasBgImage(e.target.checked)}
            size="xs"
          />
        </div>
        {hasBgImage && (
          <div className="border-2 border-dashed border-blue-200 rounded-lg p-3 mb-2 bg-blue-50 flex flex-col items-center">
            <IconUpload size="l" className="text-blue-400 mb-1" />
            <div className="text-xs text-center text-gray-600 mb-2">
              Перетащите сюда файл для загрузки
            </div>
            <div className="text-xs text-gray-400 mb-2">
              Поддерживаемые форматы: PNG, TIFF, JPG. <br />
              Подходят файлы до 1,5 МБ.
            </div>
            <label>
              <Button
                size="xs"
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
              <div className="mt-2 flex items-center space-x-2">
                <span className="text-xs text-gray-500">{bgImage.name}</span>
                <Button size="xs" view="clear" label="Удалить" onClick={handleResetBgImage} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Ширина письма */}
      <div className="flex">
        <Text size="xs" view="secondary" className="mb-1 block">
          Ширина письма
        </Text>
        <div className="flex items-center space-x-2">
          <Button
            size="xs"
            iconLeft={IconRemove}
            view="clear"
            onClick={() => handleSetWidth(emailWidth - 10)}
          />
          <input
            type="number"
            value={emailWidth}
            min={320}
            max={900}
            onChange={(e) => handleSetWidth(Number(e.target.value))}
            className="border px-2 py-1 w-16 text-center rounded text-xs"
          />
          <span className="text-xs">px</span>
          <Button
            size="xs"
            iconLeft={IconAdd}
            view="clear"
            onClick={() => handleSetWidth(emailWidth + 10)}
          />
        </div>
      </div>

      {/* Border radius */}
      <div>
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
      </div>

      {/* Отступы */}
      <div>
        <Text size="xs" view="secondary" className="mb-1 block">
          Отступы
        </Text>
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-xs w-max mx-auto">
          {(
            [
              { side: 'top', label: 'Верх' },
              { side: 'right', label: 'Правая' },
              { side: 'bottom', label: 'Низ' },
              { side: 'left', label: 'Левая' },
            ] as const
          ).map(({ side, label }) => (
            <div className="flex flex-col items-center" key={side}>
              <span className="mb-2 text-[#545B6A] font-medium">{label}</span>
              <div className="flex items-center gap-2">
                <Button
                  size="xs"
                  view="clear"
                  label="−"
                  onClick={() => handleSetPadding(side, Math.max(0, padding[side] - 1))}
                />
                <input
                  type="number"
                  value={padding[side] ?? 0}
                  min={0}
                  className="bg-[#F5F7FA] w-10 h-9 text-center text-[#545B6A] text-xs rounded-lg border-0 focus:outline-none font-medium"
                  onChange={(e) => handleSetPadding(side, Math.max(0, Number(e.target.value)))}
                  style={{ appearance: 'textfield' }}
                />
                <Button
                  size="xs"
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
        <Text size="xs" view="secondary">
          Подчеркивание ссылок
        </Text>
        <Switch
          checked={underlineLinks}
          onChange={(e) => handleSetUnderlineLinks(e.target.checked)}
          size="xs"
        />
      </div>

      {/* Цвет ссылки */}
      <div>
        <Text size="xs" view="secondary" className="mb-1 block">
          Цвет ссылки
        </Text>
        <div className="flex items-center space-x-3">
          <input
            type="color"
            value={isValidHex(linkInput) ? linkInput : '#33363C'}
            onChange={(e) => {
              handleSetLinkColor(e.target.value);
              setLinkInput(e.target.value);
            }}
            className="w-7 h-7 border rounded"
          />
          <input
            type="text"
            value={linkInput}
            onChange={(e) => setLinkInput(e.target.value)}
            onBlur={() => {
              if (isValidHex(linkInput)) handleSetLinkColor(linkInput);
              else setLinkInput(linkColor);
            }}
            className="border px-2 py-1 w-24 text-xs rounded"
            maxLength={7}
          />
        </div>
      </div>
    </div>
  );
};
