import { useEditor } from "@craftjs/core";
import React from "react";

export const SettingsPanel = () => {
  const { selected, actions } = useEditor((state, query) => {
    const [currentNodeId] = state.events.selected;
    let selected;

    if (currentNodeId) {
      selected = {
        id: currentNodeId,
        name: state.nodes[currentNodeId].data.name,
        settings: state.nodes[currentNodeId].related && state.nodes[currentNodeId].related.settings
      };
    }

    return { selected };
  });

  return (
    <div style={{ width: '280px', background: '#282c34', padding: '20px', borderLeft: '1px solid #444', color: '#fff', overflowY: 'auto' }}>
      {selected ? (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ color: '#fff', margin: 0 }}>{selected.name}</h3>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => actions.delete(selected.id)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '18px' }}>
                🗑️
              </button>
              <button onClick={() => actions.history.undo()} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '18px' }}>
                ↩️
              </button>
              <button onClick={() => actions.history.redo()} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '18px' }}>
                ↪️
              </button>
            </div>
          </div>
          <div style={{ marginBottom: '20px' }}>
            {selected.settings && React.createElement(selected.settings)}
          </div>
        </div>
      ) : (
        <p style={{ color: '#fff' }}>Select a component to see its settings.</p>
      )}
    </div>
  );
};
