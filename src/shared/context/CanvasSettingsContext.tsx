import React, { createContext, useContext, useState } from 'react';

type Padding = { top: number; right: number; bottom: number; left: number };

interface CanvasSettings {
  background: string;
  hasBgImage: boolean;
  bgImage: File | null;
  emailWidth: number;
  padding: Padding;
  underlineLinks: boolean;
  linkColor: string;
  setBackground: (v: string) => void;
  setHasBgImage: (v: boolean) => void;
  setBgImage: (v: File | null) => void;
  setEmailWidth: (v: number) => void;
  setPadding: (v: Padding) => void;
  setUnderlineLinks: (v: boolean) => void;
  setLinkColor: (v: string) => void;
}

const CanvasSettingsContext = createContext<CanvasSettings | undefined>(undefined);

export const CanvasSettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [background, setBackground] = useState<string>('#FFFFFF');
  const [hasBgImage, setHasBgImage] = useState<boolean>(false);
  const [bgImage, setBgImage] = useState<File | null>(null);
  const [emailWidth, setEmailWidth] = useState<number>(730);
  const [padding, setPadding] = useState<Padding>({ top: 0, right: 0, bottom: 0, left: 0 });
  const [underlineLinks, setUnderlineLinks] = useState<boolean>(true);
  const [linkColor, setLinkColor] = useState<string>('#33363C');

  return (
    <CanvasSettingsContext.Provider
      value={{
        background,
        hasBgImage,
        bgImage,
        emailWidth,
        padding,
        underlineLinks,
        linkColor,
        setBackground,
        setHasBgImage,
        setBgImage,
        setEmailWidth,
        setPadding,
        setUnderlineLinks,
        setLinkColor,
      }}
    >
      {children}
    </CanvasSettingsContext.Provider>
  );
};

export const useCanvasSettings = () => {
  const ctx = useContext(CanvasSettingsContext);
  if (!ctx) throw new Error('useCanvasSettings must be used within CanvasSettingsProvider');
  return ctx;
};
