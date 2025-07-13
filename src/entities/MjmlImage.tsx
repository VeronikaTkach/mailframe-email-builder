import { Button } from '@consta/uikit/Button'
import { Text } from '@consta/uikit/Text'
import { TextField } from '@consta/uikit/TextField'
import { useNode } from "@craftjs/core"
import React from 'react'

interface MjmlImageProps {
  src: string;
  alt: string;
  width: string;
  align: 'left' | 'center' | 'right';
}

export const MjmlImage = ({ src, alt, width, align }: MjmlImageProps) => {
  const { connectors: { connect, drag } } = useNode();

  const justifyContent = align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center';

  return (
    <div
      ref={(ref: HTMLDivElement | null) => {
        if (ref) connect(drag(ref))
      }}
      style={{
        padding: '5px 0',
        width: '100%',
        display: 'flex',
        justifyContent,
      }}
    >
      <img src={src} alt={alt} style={{ width: width, maxWidth: '100%' }} />
    </div>
  );
};

const MjmlImageSettings: React.FC = () => {
  const { actions: { setProp }, src, alt, width, align } = useNode<MjmlImageProps>((node) => ({
    src: node.data.props.src,
    alt: node.data.props.alt,
    width: node.data.props.width,
    align: node.data.props.align,
  }));

  const alignOptions = [
    { label: 'По левому краю', value: 'left' as const },
    { label: 'По центру', value: 'center' as const },
    { label: 'По правому краю', value: 'right' as const },
  ];

  return (
    <div className="space-y-4">
      <div>
        <Text view="secondary" size="s" className="mb-2 block">Source (URL)</Text>
        <TextField
          value={src}
          onChange={value => setProp((props: MjmlImageProps) => (props.src = value || ''), 500)}
          className="w-full"
        />
      </div>
      <div>
        <Text view="secondary" size="s" className="mb-2 block">Alt Text</Text>
        <TextField
          value={alt}
          onChange={value => setProp((props: MjmlImageProps) => (props.alt = value || ''), 500)}
          className="w-full"
        />
      </div>
       <div>
        <Text view="secondary" size="s" className="mb-2 block">Width</Text>
        <TextField
          value={width}
          onChange={value => setProp((props: MjmlImageProps) => (props.width = value || '100%'), 500)}
          className="w-full"
        />
      </div>
       <div>
        <Text view="secondary" size="s" className="mb-2 block">Позиционирование</Text>
        <div className="flex gap-2">
          {alignOptions.map((option) => (
            <Button
              key={option.value}
              view={align === option.value ? 'primary' : 'secondary'}
              size="xs"
              onClick={() => setProp((props: MjmlImageProps) => (props.align = option.value))}
              label={
                option.value === 'left'
                  ? '⬅'
                  : option.value === 'center'
                  ? '↔'
                  : '➡'
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
};

MjmlImage.craft = {
  props: {
    src: "https://steamuserimages-a.akamaihd.net/ugc/2079019457927111911/45068F1A462AF6EB757ADABDD621AB5FDE49E38E/?imw=512&imh=512&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true",
    alt: "placeholder image",
    width: "50%",
    align: 'center',
  },
  related: {
    settings: MjmlImageSettings
  },
  displayName: "MjmlImage"
}; 