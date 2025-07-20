import { Editor } from "@craftjs/core"
import { useEffect, useState } from 'react'
import { Container } from "../entities/Container"
import { MjmlBlock } from "../entities/MjmlBlock"
import { MjmlButton } from "../entities/MjmlButton"
import { MjmlColumn } from "../entities/MjmlColumn"
import { MjmlImage } from "../entities/MjmlImage"
import { MjmlSection } from "../entities/MjmlSection"
import { MjmlSocialElement } from "../entities/MjmlSocialElement"
import { MjmlSocialBlock } from "../entities/MjmlSocialBlock"
import { MjmlSpacer } from "../entities/MjmlSpacer"
import { MjmlText } from "../entities/MjmlText"
import { MjmlWrapper } from "../entities/MjmlWrapper"
import { RenderNodeWithToolbar } from "../features/NodeToolbar"
import { Canvas } from "./Canvas/Canvas"
import { ExportModal } from "./ExportModal/ExportModal"
import { Header } from "./Header/Header"
import { PropertiesPanel } from "./PropertiesPanel/PropertiesPanel"
import { Sidebar } from "./Sidebar/Sidebar"
import { HeaderTools } from "./HeaderTools/HeaderTools"

const EmailEditor = () => {
  const [templateName, setTemplateName] = useState('Название шаблона');
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [editorKey, setEditorKey] = useState(0);

  // Полная очистка всех данных CraftJS
  useEffect(() => {
    // Очищаем localStorage
    Object.keys(localStorage).forEach(key => {
      if (key.includes('craft') || key.includes('editor')) {
        localStorage.removeItem(key);
      }
    });
    
    // Очищаем sessionStorage
    Object.keys(sessionStorage).forEach(key => {
      if (key.includes('craft') || key.includes('editor')) {
        sessionStorage.removeItem(key);
      }
    });
    // Принудительно пересоздаем редактор
    setEditorKey(prevKey => prevKey + 1);
  }, []);

  const handleExport = () => {
    setIsExportModalOpen(true);
  };

  return (
    <Editor
      key={editorKey}
      onRender={RenderNodeWithToolbar}
      resolver={{
        Container,
        MjmlText,
        MjmlButton,
        MjmlWrapper,
        MjmlSection,
        MjmlColumn,
        MjmlImage,
        MjmlSpacer,
        MjmlSocialBlock,
        MjmlSocialElement,
        MjmlBlock,
      }}
    >
      <div className="email-editor">
        <Header 
          templateName={templateName}
          onTemplateNameChange={setTemplateName}
          onExport={handleExport}
        />
        
        <div className="editor-content">
          <Sidebar />
          <div className="flex flex-col w-[70vw]">
            <HeaderTools />
            <Canvas />
          </div>
          <PropertiesPanel />
        </div>
      </div>

      <ExportModal 
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </Editor>
  );
};

export default EmailEditor;