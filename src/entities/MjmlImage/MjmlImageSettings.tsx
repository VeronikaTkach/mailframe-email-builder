import { useNode } from '@craftjs/core';
import { Button } from '@consta/uikit/Button';
import { Text } from '@consta/uikit/Text';
import { TextField } from '@consta/uikit/TextField';
import type { MjmlImageProps } from './MjmlImage.types';

export const MjmlImageSettings: React.FC = () => {
  const {
    actions: { setProp },
    src,
    alt,
    width,
    align,
  } = useNode<MjmlImageProps>((node) => ({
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
        <Text view="secondary" size="s" className="mb-2 block">
          Source (URL)
        </Text>
        <TextField
          value={src}
          onChange={(value) => setProp((props: MjmlImageProps) => (props.src = value || ''), 500)}
          className="w-full"
        />
      </div>
      <div>
        <Text view="secondary" size="s" className="mb-2 block">
          Alt Text
        </Text>
        <TextField
          value={alt}
          onChange={(value) => setProp((props: MjmlImageProps) => (props.alt = value || ''), 500)}
          className="w-full"
        />
      </div>
      <div>
        <Text view="secondary" size="s" className="mb-2 block">
          Width
        </Text>
        <TextField
          value={width}
          onChange={(value) =>
            setProp((props: MjmlImageProps) => (props.width = value || '100%'), 500)
          }
          className="w-full"
        />
      </div>
      <div>
        <Text view="secondary" size="s" className="mb-2 block">
          Позиционирование
        </Text>
        <div className="flex gap-2">
          {alignOptions.map((option) => (
            <Button
              key={option.value}
              view={align === option.value ? 'primary' : 'secondary'}
              size="xs"
              onClick={() => setProp((props: MjmlImageProps) => (props.align = option.value))}
              label={option.value === 'left' ? '⬅' : option.value === 'center' ? '↔' : '➡'}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
