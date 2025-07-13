import { IconArrowUp } from '@consta/icons/IconArrowUp'
import { IconColumns } from '@consta/icons/IconColumns'
import { IconDocFilled } from '@consta/icons/IconDocFilled'
import { IconLink } from '@consta/icons/IconLink'
import { IconLogicalElement } from '@consta/icons/IconLogicalElement'
import { IconPhoto } from '@consta/icons/IconPhoto'
import { Text } from '@consta/uikit/Text'
import { Element, useEditor } from '@craftjs/core'
import React from 'react'

import { MjmlButton } from '../../entities/MjmlButton'
import { MjmlImage } from '../../entities/MjmlImage'
import { MjmlSection } from '../../entities/MjmlSection'
import { MjmlSocialBlock, MjmlSocialElement } from '../../entities/MjmlSocial'
import { MjmlSpacer } from '../../entities/MjmlSpacer'
import { MjmlText } from '../../entities/MjmlText'

interface ComponentItemProps {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  component?: React.ComponentType<any>;
  componentProps?: any;
  onClick?: () => void;
}

const ComponentItem: React.FC<ComponentItemProps> = ({ 
  icon: Icon, 
  title, 
  description, 
  component, 
  componentProps = {},
  onClick 
}) => {
  const { connectors } = useEditor();

  return (
    <div 
      ref={(ref) => {
        if (ref && component) {
          connectors.create(ref, React.createElement(component, componentProps));
        }
      }}
      className="component-item cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
          <Icon size="s" />
        </div>
        <div className="flex-1">
          <Text size="s" weight="medium" className="block">
            {title}
          </Text>
          <Text size="xs" view="secondary" className="block">
            {description}
          </Text>
        </div>
      </div>
    </div>
  );
};

export const Sidebar: React.FC = () => {
  const components = [
    {
      icon: IconColumns,
      title: 'Сетки',
      description: 'Создание колонок и структуры',
      component: MjmlSection,
      componentProps: {}
    },
    {
      icon: IconDocFilled,
      title: 'Текст',
      description: 'Добавление текстового контента',
      component: MjmlText,
      componentProps: { text: "Новый текст" }
    },
    {
      icon: IconPhoto,
      title: 'Графика',
      description: 'Изображения и медиа',
      component: MjmlImage,
    },
    {
      icon: IconLogicalElement,
      title: 'Кнопка',
      description: 'Интерактивные элементы',
      component: MjmlButton,
      componentProps: { text: "Кнопка" }
    },
    {
      icon: IconArrowUp,
      title: 'Разделитель',
      description: 'Горизонтальная линия',
      component: MjmlSpacer,
    },
    {
      icon: IconLink,
      title: 'Соцсети',
      description: 'Блок со ссылками на соцсети',
      component: MjmlSocialBlock,
      componentProps: {
        children: [
          <Element
            key="fb"
            is={MjmlSocialElement}
            href="https://facebook.com"
            src="https://i.pinimg.com/originals/7c/cb/40/7ccb40e2fa23d39346cc9dc8691d68b3.jpg"
            alt="Facebook"
          />,
          <Element
            key="tw"
            is={MjmlSocialElement}
            href="https://twitter.com"
            src="https://www.pinclipart.com/picdir/middle/212-2127737_to-submit-articles-for-publication-or-offer-interviews.png"
            alt="Twitter"
          />,
          <Element
            key="gg"
            is={MjmlSocialElement}
            href="https://google.com"
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Icons8-google.svg/640px-Icons8-google.svg.png"
            alt="Google"
          />,
        ],
      },
    },
    // {
    //   icon: IconLayers,
    //   title: 'Готовые блоки',
    //   description: 'Предустановленные шаблоны',
    // }
  ];

  return (
    <div className="editor-sidebar">
      <div className="p-4 border-b border-gray-200">
        <Text size="m" weight="medium">
          Компоненты
        </Text>
        <Text size="s" view="secondary" className="mt-1">
          Перетащите элементы в область редактирования
        </Text>
      </div>
      
      <div className="p-2">
        {components.map((item, index) => (
          <ComponentItem
            key={index}
            icon={item.icon}
            title={item.title}
            description={item.description}
            component={item.component}
            componentProps={item.componentProps}
          />
        ))}
      </div>
    </div>
  );
}; 