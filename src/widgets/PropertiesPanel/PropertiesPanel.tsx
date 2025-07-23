import { IconCopy } from '@consta/icons/IconCopy';
import { IconClose } from '@consta/icons/IconClose';
import { IconTrash } from '@consta/icons/IconTrash';
import { Button } from '@consta/uikit/Button';
import { Text } from '@consta/uikit/Text';
import { useEditor } from '@craftjs/core';
import React from 'react';
import { CanvasSettingsPanel } from './CanvasSettingsPanel';

// Универсальная функция для получения имени компонента
function getNodeDisplayName(node: any) {
  const type = node.data.type;
  if (typeof type === 'function' && type.craft?.name) {
    return type.craft.name;
  }
  if (typeof type === 'object' && type?.resolvedName) {
    return type.resolvedName;
  }
  if (typeof type === 'string') {
    return type;
  }
  return 'Компонент';
}

export const PropertiesPanel: React.FC = () => {
  const { selected, actions, query } = useEditor((state) => {
    const [currentNodeId] = state.events.selected || [];
    let selected;
    if (currentNodeId && state.nodes[currentNodeId]) {
      const node = state.nodes[currentNodeId];
      selected = {
        id: currentNodeId,
        name: getNodeDisplayName(node),
        settings: node.related?.settings,
      };
    }
    return { selected };
  });

  // Проверка: если выбран именно корневой контейнер (canvas)
  const isCanvas =
    selected &&
    (selected.id === 'ROOT_CANVAS' || selected.id === 'ROOT' || selected.name === 'Container');

  return (
    <div className="editor-properties">
      {selected ? (
        <div className="p-4">
          <div className="flex items-center justify-between mb-6">
            <Text size="l" weight="medium">
              {isCanvas ? 'Дизайн' : selected.name}
            </Text>
            {!isCanvas && (
              <div className="flex items-center space-x-2">
                <Button
                  view="ghost"
                  size="xs"
                  iconLeft={IconCopy}
                  onClick={() => {
                    if (!selected) return;
                    const nodeTree = query.node(selected.id).toNodeTree();
                    const parent = query.node(selected.id).get().data.parent;
                    if (parent && nodeTree) {
                      actions.addNodeTree(nodeTree, parent);
                    }
                  }}
                  title="Копировать"
                />

                <Button
                  view="ghost"
                  size="xs"
                  iconLeft={IconTrash}
                  onClick={() => {
                    if (!selected) return;
                    actions.delete(selected.id);
                    actions.selectNode('ROOT');
                  }}
                  title="Удалить"
                />

                <Button
                  view="ghost"
                  size="xs"
                  iconLeft={IconClose}
                  onClick={() => actions.selectNode('ROOT')}
                  title="Закрыть"
                />
              </div>
            )}
          </div>
          <div className="space-y-4">
            {isCanvas ? (
              <CanvasSettingsPanel />
            ) : (
              selected.settings && React.createElement(selected.settings)
            )}
          </div>
        </div>
      ) : (
        <div className="p-4">
          <div className="text-center py-16">
            <div className="w-12 h-12 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
              {/* ... */}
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
