import { Button } from '@consta/uikit/Button'
import { Modal } from '@consta/uikit/Modal'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useEditor } from "@craftjs/core"
import React, { useState } from 'react'

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const { query } = useEditor();
  const [activeTab, setActiveTab] = useState<'json' | 'html'>('json');
  const [copySuccess, setCopySuccess] = useState<string | null>(null);

  const getJsonData = () => {
    return JSON.stringify(query.serialize(), null, 2);
  };

  const convertNodeToHtml = (nodeId: string, nodes: any): string => {
    const node = nodes[nodeId];
    if (!node) return '';

    const { type, props, nodes: childNodes, linkedNodes } = node;
    const componentName = type.resolvedName;

    let childrenHtml = (childNodes || []).map((childId: string) => 
      convertNodeToHtml(childId, nodes)
    ).join('');

    // Обрабатываем и linkedNodes
    if (linkedNodes) {
      childrenHtml += Object.values(linkedNodes).map((nodeId: any) =>
        convertNodeToHtml(nodeId, nodes)
      ).join('');
    }

    switch (componentName) {
      case 'MjmlWrapper': // MjmlWrapper и Container используют одинаковую логику
      case 'Container': {
        // Извлекаем props с дефолтами
        const background = props.background || '#fff';
        const borderRadius = props.borderRadius || 8;
        const emailWidth = props.emailWidth || 730;
        const padding = props.padding || { top: 0, right: 0, bottom: 0, left: 0 };
        const bgImage = props.bgImageUrl; // строка base64 или ссылка
        const hasBgImage = props.hasBgImage;

        // Inline style для корня
        const style = [
          `background:${background}`,
          `border-radius:${borderRadius}px`,
          `width:${emailWidth}px`,
          `margin:0 auto`,
          `padding:${padding.top ?? 0}px ${padding.right ?? 0}px ${padding.bottom ?? 0}px ${padding.left ?? 0}px`,
          hasBgImage && bgImage ? `background-image:url('${bgImage}');background-size:cover;` : '',
          `box-sizing:border-box`
        ].filter(Boolean).join(';');

        return `<div style="${style}">
          ${childrenHtml}
        </div>`;
      }
      
      case 'MjmlSection':
        return `<div style="display: flex; gap: 10px; padding: 10px 0;">
          ${childrenHtml}
        </div>`;

      case 'MjmlColumn':
        return `<div style="flex-basis: ${props.width || '100%'}; padding: 10px; min-height: 50px;">
          ${childrenHtml}
        </div>`;

      case 'MjmlImage':
        const imageAlign = props.align === 'left' ? 'flex-start' : props.align === 'right' ? 'flex-end' : 'center';
        return `<div style="display: flex; justify-content: ${imageAlign}; padding: 5px 0;">
            <img src="${props.src}" alt="${props.alt}" style="width: ${props.width}; max-width: 100%;" />
        </div>`;

      case 'MjmlSpacer':
        return `<div style="width: 100%; border-top: ${props.thickness || '2px'} ${props.lineStyle || 'dashed'} ${props.color || '#dddddd'}; padding: 10px 0;"></div>`;

      case 'MjmlSocialBlock':
        const blockAlign = props.align === 'left' ? 'flex-start' : props.align === 'right' ? 'flex-end' : 'center';
        return `<div style="display: flex; justify-content: ${blockAlign}; gap: 10px; padding: 10px 0;">${childrenHtml}</div>`;

      case 'MjmlSocialElement':
        return `<a href="${props.href}" target="_blank" style="display: inline-block;">
          <img src="${props.src}" alt="${props.alt}" style="width: 32px;" />
        </a>`;

      case 'MjmlText':
        const Tag = props.tag || 'p';
        return `<${Tag} style="font-size: ${props.fontSize || '16px'}; font-family: ${props.fontFamily || 'Inter'}; font-weight: ${props.fontWeight || 'normal'}; font-style: ${props.fontStyle || 'normal'}; text-decoration: ${props.textDecoration || 'none'}; text-align: ${props.textAlign || 'left'}; line-height: ${props.lineHeight || '1.5'}; color: ${props.color || '#33363C'}; padding: 5px 0; margin: 0;">${props.text || 'Hi'}</${Tag}>`;

      case 'MjmlButton':
        const buttonAlign = props.align === 'left' ? 'flex-start' : props.align === 'right' ? 'flex-end' : 'center';
        return `<div style="display: flex; justify-content: ${buttonAlign}; padding: 5px 0;">
            <button style="color: ${props.color || '#ffffff'}; background-color: ${props.backgroundColor || '#007bff'}; padding: 10px 15px; border-radius: ${props.borderRadius || '3px'}; border: none; width: ${props.width || 'auto'};">${props.text || 'Click me'}</button>
        </div>`;

      default:
        // Для ROOT и других неизвестных просто рендерим детей
        return childrenHtml;
    }
  };

  const getHtmlData = () => {
    const serialized = query.serialize();
    const nodes = JSON.parse(serialized); // Парсим JSON-строку в объект
    
    // Отладка
    console.log('Serialized data:', serialized);
    console.log('ROOT node:', nodes.ROOT);
    console.log('ROOT children:', nodes.ROOT?.nodes);
    
    // Начинаем с ROOT узла
    const bodyContent = convertNodeToHtml('ROOT', nodes);
    
    console.log('Generated HTML body:', bodyContent);
    
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Email Template</title>
</head>
<body>
  <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
    ${bodyContent}
  </div>
</body>
</html>`;
  };

  const getCurrentData = () => {
    return activeTab === 'json' ? getJsonData() : getHtmlData();
  };

  const handleCopy = () => {
    try {
      // Fallback для старых браузеров
      const textArea = window.document.createElement('textarea');
      textArea.value = getCurrentData();
      window.document.body.appendChild(textArea);
      textArea.select();
      window.document.execCommand('copy');
      window.document.body.removeChild(textArea);
      
      setCopySuccess('Скопировано!');
      setTimeout(() => setCopySuccess(null), 2000);
    } catch (err) {
      setCopySuccess('Ошибка копирования');
      setTimeout(() => setCopySuccess(null), 2000);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      hasOverlay
      className='w-full'
    >
      <div className="p-6 w-full">
        <div className="flex items-center justify-between mb-6">
          <Text size="xl" weight="bold">
            Экспорт шаблона
          </Text>
          <Button
            view="ghost"
            size="s"
            onClick={onClose}
            label="✕"
          />
        </div>

        <div className="mb-4 flex space-x-2">
          <Button
            view={activeTab === 'json' ? 'primary' : 'secondary'}
            size="s"
            onClick={() => setActiveTab('json')}
            label="JSON"
          />
          <Button
            view={activeTab === 'html' ? 'primary' : 'secondary'}
            size="s"
            onClick={() => setActiveTab('html')}
            label="HTML"
          />
        </div>

        <div className="mb-4">
          <TextField
            value={getCurrentData()}
            type="textarea"
            rows={15}
            readOnly
            className="w-full font-mono text-sm"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              view="primary"
              size="s"
              onClick={handleCopy}
              label="Копировать"
            />
          </div>
          
          {copySuccess && (
            <Text size="s" view="success">
              {copySuccess}
            </Text>
          )}
        </div>
      </div>
    </Modal>
  );
}; 