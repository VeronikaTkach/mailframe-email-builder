import { useEditor } from '@craftjs/core';

export const Viewport = ({ children }: any) => {
  const { connectors } = useEditor();
  return (
    <div style={{ flex: 1, background: '#333', overflowY: 'auto' }}>
      <div
        ref={(ref: any) => connectors.select(ref, 'ROOT')}
        style={{
          minHeight: '100%',
          background: '#fff',
          margin: '20px auto',
          width: '600px',
          boxShadow: '0 0 10px rgba(0,0,0,0.5)',
        }}
      >
        {children}
      </div>
    </div>
  );
};
