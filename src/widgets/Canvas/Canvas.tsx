import { Element, Frame } from "@craftjs/core"
import React from 'react'
import { Container } from '../../entities/Container'

export const Canvas: React.FC = () => {
  return (
    <div className="editor-canvas">
      <div className="max-w-2xl mx-auto">
        <Frame>
          <Element is={Container} canvas id="ROOT_CANVAS">
          </Element>
        </Frame>
      </div>
    </div>
  );
}; 