import { Element, useEditor } from '@craftjs/core';
import { MjmlButton } from '../entities/MjmlButton';
import { MjmlText } from '../entities/MjmlText/MjmlText';
import { MjmlSection } from '../entities/MjmlSection';
import { MjmlColumn } from '../entities/MjmlColumn';

export const Toolbox = () => {
  const { connectors, query } = useEditor();

  const handleRender = () => {
    const json = query.serialize();
    console.log(json);
    // Here you would send the JSON to your backend to be rendered with MJML
    alert('Check the console for the JSON output. This would be sent to the backend.');
  };

  const buttonStyle = {
    margin: '5px',
    padding: '10px',
    border: '1px solid #444',
    borderRadius: '3px',
    background: '#333',
    cursor: 'pointer',
    color: '#fff',
  };

  return (
    <div
      style={{
        padding: '10px',
        borderBottom: '1px solid #444',
        background: '#282c34',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}
    >
      <button
        ref={(ref: any) =>
          connectors.create(
            ref,
            <MjmlText
              text="New Text"
              tag={'h1'}
              fontSize={''}
              fontFamily={''}
              fontWeight={'bold'}
              fontStyle={'normal'}
              textDecoration={'none'}
              textTransform={'none'}
              textAlign={'center'}
              lineHeight={''}
              color={''}
              marginTop={''}
              marginRight={''}
              marginBottom={''}
              marginLeft={''}
            />,
          )
        }
        style={buttonStyle}
      >
        Text
      </button>
      <button ref={(ref: any) => connectors.create(ref, <MjmlButton />)} style={buttonStyle}>
        Button
      </button>
      <button
        ref={(ref: any) => connectors.create(ref, <Element is={MjmlSection} canvas />)}
        style={buttonStyle}
      >
        Section
      </button>
      <button
        ref={(ref: any) => connectors.create(ref, <Element is={MjmlColumn} canvas />)}
        style={buttonStyle}
      >
        Column
      </button>
      <button
        onClick={handleRender}
        style={{ ...buttonStyle, background: '#2ecc71', color: 'white' }}
      >
        Render
      </button>
    </div>
  );
};
