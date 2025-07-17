import { Element, Frame } from "@craftjs/core";
import React from "react";
import { Container } from "../../entities/Container";

export const Canvas: React.FC = () => {
  return (
    <div className="editor-canvas">
      <div className="mx-auto" style={{ maxWidth: 900 }}>
        <Frame>
          <Element
            is={Container}
            canvas
            id="ROOT_CANVAS"
          />
        </Frame>
      </div>
    </div>
  );
};
