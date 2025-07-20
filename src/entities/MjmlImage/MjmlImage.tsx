import { useNode } from '@craftjs/core';
import { MjmlImageSettings } from './MjmlImageSettings';
import type { MjmlImageProps } from './MjmlImage.types';

export const MjmlImage = ({ src, alt, width, align }: MjmlImageProps) => {
  const {
    connectors: { connect, drag },
  } = useNode();

  const justifyContent =
    align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center';

  return (
    <div
      ref={(ref: HTMLDivElement | null) => {
        if (ref) connect(drag(ref));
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

MjmlImage.craft = {
  props: {
    src: 'https://steamuserimages-a.akamaihd.net/ugc/2079019457927111911/45068F1A462AF6EB757ADABDD621AB5FDE49E38E/?imw=512&imh=512&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true',
    alt: 'placeholder image',
    width: '50%',
    align: 'center',
  },
  related: {
    settings: MjmlImageSettings,
  },
  name: 'Картинка',
};
