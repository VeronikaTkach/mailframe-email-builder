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
      ([, node]: any) =>
        node.data?.name === 'Container' &&
        !node.data?.parent
    );
    return { rootNode: entry ? entry[1] : undefined };
  });

  // Локальные значения для input[type=text]
  const [bgInput, setBgInput] = useState('#FFFFFF');
  const [linkInput, setLinkInput] = useState('#33363C');

  // Получаем текущие style из rootNode
  const style = rootNode?.data?.props?.style || {};

  const { actions } = useEditor();

  // Извлекаем параметры
  const background = style.background || '#FFFFFF';
  const emailWidth = style.width || 730;
  const padding = {
    top: style.paddingTop || 0,
    right: style.paddingRight || 0,
    bottom: style.paddingBottom || 0,
    left: style.paddingLeft || 0,
  };
  const hasBgImage = style.hasBgImage || false;
  const bgImage = style.bgImage || null;
  const underlineLinks = style.underlineLinks ?? true;
  const linkColor = style.linkColor || '#33363C';

  // Синхронизация с инпутами
  useEffect(() => setBgInput(background), [background]);
  useEffect(() => setLinkInput(linkColor), [linkColor]);

  // --- Handlers ---

  // Цвет фона
  const handleSetBackground = (value: string) => {
    if (!rootNode?.id) return;
    actions.setProp(rootNode.id, (props: any) => {
      props.style = { ...props.style, background: value };
    });
  };

  // Ширина письма
  const handleSetWidth = (value: number) => {
    if (!rootNode?.id) return;
    actions.setProp(rootNode.id, (props: any) => {
      props.style = { ...props.style, width: Math.max(320, Math.min(900, value)) };
    });
  };

  // Padding
  const handleSetPadding = (side: keyof typeof padding, value: number) => {
    if (!rootNode?.id) return;
    actions.setProp(rootNode.id, (props: any) => {
      props.style = {
        ...props.style,
        [`padding${side.charAt(0).toUpperCase() + side.slice(1)}`]: Math.max(0, value),
      };
    });
  };

  // BgImage (bool)
  const handleSetHasBgImage = (checked: boolean) => {
    if (!rootNode?.id) return;
    actions.setProp(rootNode.id, (props: any) => {
      props.style = { ...props.style, hasBgImage: checked };
      if (!checked) props.style.bgImage = null;
    });
  };

  // BgImage (file)
  const handleBgImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!rootNode?.id) return;
    const file = e.target.files?.[0] || null;
    actions.setProp(rootNode.id, (props: any) => {
      props.style = { ...props.style, bgImage: file, hasBgImage: !!file };
    });
  };

  // BgImage сброс
  const handleResetBgImage = () => {
    if (!rootNode?.id) return;
    actions.setProp(rootNode.id, (props: any) => {
      props.style = { ...props.style, bgImage: null, hasBgImage: false };
    });
  };

  // Подчеркивание ссылок
  const handleSetUnderlineLinks = (checked: boolean) => {
    if (!rootNode?.id) return;
    actions.setProp(rootNode.id, (props: any) => {
      props.style = { ...props.style, underlineLinks: checked };
    });
  };

  // Цвет ссылки
  const handleSetLinkColor = (value: string) => {
    if (!rootNode?.id) return;
    actions.setProp(rootNode.id, (props: any) => {
      props.style = { ...props.style, linkColor: value };
    });
  };

  if (!rootNode) {
    return <div>Canvas не найден</div>;
  }

  return (
    <div className="space-y-5">
      <Text size="l" weight="bold" className="mb-2">
        Дизайн
      </Text>

      {/* Цвет фона */}
      <div>
        <Text size="xs" view="secondary" className="mb-1 block">Цвет фона</Text>
        <div className="flex items-center space-x-3">
          <input
            type="color"
            value={isValidHex(bgInput) ? bgInput : "#ffffff"}
            onChange={(e) => {
              handleSetBackground(e.target.value);
              setBgInput(e.target.value);
            }}
            className="w-7 h-7 border rounded"
          />
          <input
            type="text"
            value={bgInput}
            onChange={e => setBgInput(e.target.value)}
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
          <Text size="xs" view="secondary">Фоновое изображение</Text>
          <Switch
            checked={hasBgImage}
            onChange={e => handleSetHasBgImage(e.target.checked)}
            size="xs"
          />
        </div>
        {hasBgImage && (
          <div className="border-2 border-dashed border-blue-200 rounded-lg p-3 mb-2 bg-blue-50 flex flex-col items-center">
            <IconUpload size="l" className="text-blue-400 mb-1" />
            <div className="text-xs text-center text-gray-600 mb-2">Перетащите сюда файл для загрузки</div>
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
                <Button
                  size="xs"
                  view="clear"
                  label="Удалить"
                  onClick={handleResetBgImage}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Ширина письма */}
      <div>
        <Text size="xs" view="secondary" className="mb-1 block">Ширина письма</Text>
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
            onChange={e => handleSetWidth(Number(e.target.value))}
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

      {/* Отступы */}
      <div>
        <Text size="xs" view="secondary" className="mb-1 block">Отступы</Text>
        <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
          {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
            <div className="flex items-center space-x-1" key={side}>
              <span className="w-10 capitalize">
                {{
                  top: 'Верх',
                  right: 'Правая',
                  bottom: 'Низ',
                  left: 'Левая',
                }[side]}
              </span>
              <Button
                size="xs"
                iconLeft={IconRemove}
                view="clear"
                onClick={() => handleSetPadding(side, padding[side] - 1)}
              />
              <input
                type="number"
                value={padding[side]}
                min={0}
                className="border px-1 py-1 w-9 text-center rounded"
                onChange={e =>
                  handleSetPadding(side, Number(e.target.value))
                }
              />
              <Button
                size="xs"
                iconLeft={IconAdd}
                view="clear"
                onClick={() => handleSetPadding(side, padding[side] + 1)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Подчеркивание ссылок */}
      <div className="flex items-center justify-between">
        <Text size="xs" view="secondary">Подчеркивание ссылок</Text>
        <Switch
          checked={underlineLinks}
          onChange={e => handleSetUnderlineLinks(e.target.checked)}
          size="xs"
        />
      </div>

      {/* Цвет ссылки */}
      <div>
        <Text size="xs" view="secondary" className="mb-1 block">Цвет ссылки</Text>
        <div className="flex items-center space-x-3">
          <input
            type="color"
            value={isValidHex(linkInput) ? linkInput : "#33363C"}
            onChange={e => {
              handleSetLinkColor(e.target.value);
              setLinkInput(e.target.value);
            }}
            className="w-7 h-7 border rounded"
          />
          <input
            type="text"
            value={linkInput}
            onChange={e => setLinkInput(e.target.value)}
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
