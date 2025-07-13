import { IconBackward } from '@consta/icons/IconBackward'
import { IconForward } from '@consta/icons/IconForward'
import { IconTrash } from '@consta/icons/IconTrash'
import { Button } from '@consta/uikit/Button'
import { Text } from '@consta/uikit/Text'
import { useEditor } from "@craftjs/core"
import React from 'react'

export const PropertiesPanel: React.FC = () => {
  const { selected, actions } = useEditor((state, query) => {
    const [currentNodeId] = state.events.selected;
    let selected;

    if (currentNodeId && state.nodes[currentNodeId]) {
      const node = state.nodes[currentNodeId];
      selected = {
        id: currentNodeId,
        name: node.data?.name || 'Component',
        settings: node.related?.settings
      };
    }

    return { selected };
  });

  return (
    <div className="editor-properties">
      {selected ? (
        <div className="p-4">
          <div className="flex items-center justify-between mb-6">
            <Text size="l" weight="medium">
              {selected.name}
            </Text>
            <div className="flex items-center space-x-2">
              <Button
                view="ghost"
                size="xs"
                iconLeft={IconTrash}
                onClick={() => actions.delete(selected.id)}
                title="Удалить"
              />
              <Button
                view="ghost"
                size="xs"
                iconLeft={IconBackward}
                onClick={() => actions.history.undo()}
                title="Отменить"
              />
              <Button
                view="ghost"
                size="xs"
                iconLeft={IconForward}
                onClick={() => actions.history.redo()}
                title="Повторить"
              />
            </div>
          </div>
          
          <div className="space-y-4">
            {selected.settings && React.createElement(selected.settings)}
          </div>
        </div>
      ) : (
        <div className="p-4">
          <div className="text-center py-16">
            <div className="w-12 h-12 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <svg 
                className="w-6 h-6 text-gray-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.122 2.122" 
                />
              </svg>
            </div>
            
            <Text size="m" weight="medium" className="block mb-2">
              Выберите элемент
            </Text>
            
            <Text size="s" view="secondary">
              Кликните на элемент в области редактирования, чтобы настроить его свойства
            </Text>
          </div>
        </div>
      )}
    </div>
  );
}; 