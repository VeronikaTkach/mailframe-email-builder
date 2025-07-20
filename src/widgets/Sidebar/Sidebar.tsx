import { IconArrowUp } from '@consta/icons/IconArrowUp';
import { IconColumns } from '@consta/icons/IconColumns';
import { IconDraggable } from '@consta/icons/IconDraggable';
import { IconPanelBottom } from '@consta/icons/IconPanelBottom';
import { IconPhoto } from '@consta/icons/IconPhoto';
import { IconShare } from '@consta/icons/IconShare';
import { IconType } from '@consta/icons/IconType';
import { Tabs } from '@consta/uikit/Tabs';
import { Text } from '@consta/uikit/Text';
import { Element, useEditor } from '@craftjs/core';
import React, { useState } from 'react';

import { MjmlBlock } from '../../entities/MjmlBlock';
import { MjmlButton } from '../../entities/MjmlButton';
import { MjmlImage } from '../../entities/MjmlImage';
import { MjmlSection } from '../../entities/MjmlSection';
import { MjmlSocialBlock } from '../../entities/MjmlSocialBlock';
import { MjmlSocialElement } from '../../entities/MjmlSocialElement';
import { MjmlSpacer } from '../../entities/MjmlSpacer';
import { MjmlText } from '../../entities/MjmlText';

interface ComponentItemProps {
  icon: React.ComponentType<any>;
  title: string;
  component?: React.ComponentType<any> | React.ReactElement;
  componentProps?: any;
  isCanvas?: boolean;
  onClick?: () => void;
}

const ComponentItem: React.FC<ComponentItemProps> = ({
  icon: Icon,
  title,
  component,
  componentProps = {},
  isCanvas,
  onClick,
}) => {
  const { connectors } = useEditor();

  return (
    <div
      ref={(ref) => {
        if (ref && component) {
          if (React.isValidElement(component)) {
            connectors.create(ref, component);
          } else {
            const element = React.createElement(component, componentProps);
            const finalElement = isCanvas ? (
              <Element is={element.type} {...element.props} canvas />
            ) : (
              element
            );
            connectors.create(ref, finalElement);
          }
        }
      }}
      className="flex flex-col items-center justify-between h-27 w-27 p-2 rounded-xl border border-gray-200 hover:shadow transition cursor-pointer bg-white relative group"
      onClick={onClick}
    >
      <div className="flex flex-col items-center justify-center flex-1">
        <div className="w-6 h-6 flex items-center justify-center">
          <Icon size="m" className="text-[var(--primary)]" />
        </div>
        <Text size="s" weight="regular" align="center">
          {title}
        </Text>
      </div>
      <div className="flex justify-center pb-2">
        <IconDraggable size="s" className="transform rotate-90 text-gray-300" />
      </div>
    </div>
  );
};

const COMPONENTS = [
  {
    icon: IconColumns,
    title: 'Сетки',
    component: (
      <MjmlSection>
        <Element is={MjmlBlock} canvas />
        <Element is={MjmlBlock} canvas />
      </MjmlSection>
    ),
  },
  {
    icon: IconDraggable,
    title: 'Блок',
    component: MjmlBlock,
    isCanvas: true,
  },
  {
    icon: IconType,
    title: 'Текст',
    component: MjmlText,
    componentProps: { text: 'Новый текст' },
  },
  {
    icon: IconPhoto,
    title: 'Картинка',
    component: MjmlImage,
  },
  {
    icon: IconPanelBottom,
    title: 'Кнопка',
    component: MjmlButton,
    componentProps: { text: 'Кнопка' },
  },
  {
    icon: IconArrowUp,
    title: 'Отступ',
    component: MjmlSpacer,
  },
  {
    icon: IconShare,
    title: 'Соцсети',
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
];

const tabs = [
  { name: 'Контент', value: 'content' },
  { name: 'Модули', value: 'modules' },
];

export const Sidebar: React.FC = () => {
  const [tab, setTab] = useState<{ name: string; value: string } | undefined>(tabs[0]);

  return (
    <div className="bg-white w-[270px] min-h-screen border-gray-100 flex flex-col items-center">
      <div className="pt-4 pb-2 w-full flex justify-center">
        <Tabs
          value={tab ?? tabs[0]}
          onChange={(value) => {
            if (value) setTab(value);
          }}
          items={tabs}
          size="m"
          view="clear"
          linePosition="bottom"
          getItemLabel={(item) => item.name}
          className="custom-sidebar-tabs"
        />
      </div>

      <div className="flex-1 px-3 py-2">
        {tab && tab.value === 'content' ? (
          <div className="grid grid-cols-2 gap-1">
            {COMPONENTS.map((item, i) => (
              <ComponentItem
                key={i}
                icon={item.icon}
                title={item.title}
                component={item.component}
                componentProps={item.componentProps}
                isCanvas={item.isCanvas}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <Text size="s">Пока нет модулей</Text>
          </div>
        )}
      </div>
    </div>
  );
};
