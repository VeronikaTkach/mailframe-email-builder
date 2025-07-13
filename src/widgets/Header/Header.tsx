import { IconBackward } from '@consta/icons/IconBackward'
import { IconEye } from '@consta/icons/IconEye'
import { IconForward } from '@consta/icons/IconForward'
import { IconSettings } from '@consta/icons/IconSettings'
import { Button } from '@consta/uikit/Button'
import { TextField } from '@consta/uikit/TextField'
import React, { useState } from 'react'

interface HeaderProps {
  templateName: string;
  onTemplateNameChange: (name: string) => void;
  onExport: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  templateName, 
  onTemplateNameChange, 
  onExport 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [localName, setLocalName] = useState(templateName);

  const handleNameSubmit = () => {
    onTemplateNameChange(localName);
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleNameSubmit();
    }
    if (e.key === 'Escape') {
      setLocalName(templateName);
      setIsEditing(false);
    }
  };

  return (
    <div className="editor-header">
      <div className="flex items-center space-x-4">
        <Button
          view="ghost"
          iconLeft={IconBackward}
          size="s"
        />
        
        {isEditing ? (
          <TextField
            value={localName}
            onChange={(e) => setLocalName(e || '')}
            onBlur={handleNameSubmit}
            onKeyDown={handleKeyPress}
            size="s"
            autoFocus
            className="min-w-48"
          />
        ) : (
          <h1 
            className="text-lg font-medium cursor-pointer hover:text-blue-600"
            onClick={() => setIsEditing(true)}
          >
            {templateName}
          </h1>
        )}
      </div>

      <div className="flex items-center space-x-2">
        <Button
          view="ghost"
          iconLeft={IconBackward}
          size="s"
          title="Отменить"
        />
        <Button
          view="ghost"
          iconLeft={IconForward}
          size="s"
          title="Повторить"
        />
        <Button
          view="ghost"
          iconLeft={IconEye}
          size="s"
          title="Предварительный просмотр"
        />
        <Button
          view="ghost"
          iconLeft={IconSettings}
          size="s"
          title="Настройки"
        />
      </div>

      <div className="flex items-center space-x-3">
        <Button
          view="primary"
          size="s"
          onClick={onExport}
          label="Создать рассылку"
        />
      </div>
    </div>
  );
}; 