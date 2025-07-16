import React, { useState } from 'react';
import { Text } from '@consta/uikit/Text';
import { Switch } from '@consta/uikit/Switch';
import { Button } from '@consta/uikit/Button';
import { IconUpload } from '@consta/icons/IconUpload';
import { IconAdd} from '@consta/icons/IconAdd';
import { IconRemove } from '@consta/icons/IconRemove';

export const CanvasSettingsPanel: React.FC = () => {
  // Локальный стейт для параметров (замени на Redux/useEditor если надо)
  const [background, setBackground] = useState<string>('#FFFFFF');
  const [hasBgImage, setHasBgImage] = useState<boolean>(false);
  const [bgImage, setBgImage] = useState<File | null>(null);
  const [emailWidth, setEmailWidth] = useState<number>(730);

  // Отступы
  const [padding, setPadding] = useState({
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  });

  const [underlineLinks, setUnderlineLinks] = useState<boolean>(true);
  const [linkColor, setLinkColor] = useState<string>('#33363C');

  // Обработчик загрузки файла
  const handleBgImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setBgImage(e.target.files[0]);
      setHasBgImage(true);
    }
  };

  // Управление шириной
  const handleWidthChange = (delta: number) => {
    setEmailWidth((w) => Math.max(320, Math.min(900, w + delta)));
  };

  // Управление отступами
  const handlePaddingChange = (side: keyof typeof padding, delta: number) => {
    setPadding((prev) => ({
      ...prev,
      [side]: Math.max(0, prev[side] + delta),
    }));
  };

  // Сброс фонового изображения
  const handleResetBgImage = () => {
    setBgImage(null);
    setHasBgImage(false);
  };

  return (
    <div className="space-y-5">
      <Text size="l" weight="bold" className="mb-2">
        Дизайн
      </Text>

      {/* Цвет фона */}
      <div>
        <Text size="xs" view="secondary" className="mb-1 block">
          Цвет фона
        </Text>
        <div className="flex items-center space-x-3">
          <input
            type="color"
            value={background}
            onChange={(e) => setBackground(e.target.value)}
            className="w-7 h-7 border rounded"
          />
          <input
            type="text"
            value={background}
            onChange={(e) => setBackground(e.target.value)}
            className="border px-2 py-1 w-24 text-xs rounded"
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
            onChange={({ checked }) => setHasBgImage(checked)}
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
        <Text size="xs" view="secondary" className="mb-1 block">
          Ширина письма
        </Text>
        <div className="flex items-center space-x-2">
          <Button
            size="xs"
            iconLeft={IconRemove}
            view="clear"
            onClick={() => handleWidthChange(-10)}
          />
          <input
            type="number"
            value={emailWidth}
            min={320}
            max={900}
            onChange={(e) => setEmailWidth(Number(e.target.value))}
            className="border px-2 py-1 w-16 text-center rounded text-xs"
          />
          <span className="text-xs">px</span>
          <Button
            size="xs"
            iconLeft={IconAdd}
            view="clear"
            onClick={() => handleWidthChange(10)}
          />
        </div>
      </div>

      {/* Отступы */}
      <div>
        <Text size="xs" view="secondary" className="mb-1 block">
          Отступы
        </Text>
        <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs">
          <div className="flex items-center space-x-1">
            <span className="w-10">Верх</span>
            <Button
              size="xs"
              iconLeft={IconRemove}
              view="clear"
              onClick={() => handlePaddingChange('top', -1)}
            />
            <input
              type="number"
              value={padding.top}
              min={0}
              className="border px-1 py-1 w-9 text-center rounded"
              onChange={(e) =>
                setPadding({ ...padding, top: Number(e.target.value) })
              }
            />
            <Button
              size="xs"
              iconLeft={IconAdd}
              view="clear"
              onClick={() => handlePaddingChange('top', 1)}
            />
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-10">Правая</span>
            <Button
              size="xs"
              iconLeft={IconRemove}
              view="clear"
              onClick={() => handlePaddingChange('right', -1)}
            />
            <input
              type="number"
              value={padding.right}
              min={0}
              className="border px-1 py-1 w-9 text-center rounded"
              onChange={(e) =>
                setPadding({ ...padding, right: Number(e.target.value) })
              }
            />
            <Button
              size="xs"
              iconLeft={IconAdd}
              view="clear"
              onClick={() => handlePaddingChange('right', 1)}
            />
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-10">Низ</span>
            <Button
              size="xs"
              iconLeft={IconRemove}
              view="clear"
              onClick={() => handlePaddingChange('bottom', -1)}
            />
            <input
              type="number"
              value={padding.bottom}
              min={0}
              className="border px-1 py-1 w-9 text-center rounded"
              onChange={(e) =>
                setPadding({ ...padding, bottom: Number(e.target.value) })
              }
            />
            <Button
              size="xs"
              iconLeft={IconAdd}
              view="clear"
              onClick={() => handlePaddingChange('bottom', 1)}
            />
          </div>
          <div className="flex items-center space-x-1">
            <span className="w-10">Левая</span>
            <Button
              size="xs"
              iconLeft={IconRemove}
              view="clear"
              onClick={() => handlePaddingChange('left', -1)}
            />
            <input
              type="number"
              value={padding.left}
              min={0}
              className="border px-1 py-1 w-9 text-center rounded"
              onChange={(e) =>
                setPadding({ ...padding, left: Number(e.target.value) })
              }
            />
            <Button
              size="xs"
              iconLeft={IconAdd}
              view="clear"
              onClick={() => handlePaddingChange('left', 1)}
            />
          </div>
        </div>
      </div>

      {/* Подчеркивание ссылок */}
      <div className="flex items-center justify-between">
        <Text size="xs" view="secondary">
          Подчеркивание ссылок
        </Text>
        <Switch
          checked={underlineLinks}
          onChange={({ checked }) => setUnderlineLinks(checked)}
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
            value={linkColor}
            onChange={(e) => setLinkColor(e.target.value)}
            className="w-7 h-7 border rounded"
          />
          <input
            type="text"
            value={linkColor}
            onChange={(e) => setLinkColor(e.target.value)}
            className="border px-2 py-1 w-24 text-xs rounded"
          />
        </div>
      </div>
    </div>
  );
};

