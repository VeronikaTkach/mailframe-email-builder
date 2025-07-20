import React, { createContext, useContext, useState } from 'react';

export type Padding = { top: number; right: number; bottom: number; left: number };

export interface CanvasSettingsContextValue {
  background: string;
  setBackground: (v: string) => void;

  hasBgImage: boolean;
  setHasBgImage: (v: boolean) => void;

  bgImage: File | null;
  setBgImage: (v: File | null) => void;

  emailWidth: number;
  setEmailWidth: (v: number) => void;

  padding: Padding;
  setPadding: (v: Padding) => void;

  underlineLinks: boolean;
  setUnderlineLinks: (v: boolean) => void;

  linkColor: string;
  setLinkColor: (v: string) => void;
}

const CanvasSettingsContext = createContext<CanvasSettingsContextValue | undefined>(undefined);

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
        setBackground,
        hasBgImage,
        setHasBgImage,
        bgImage,
        setBgImage,
        emailWidth,
        setEmailWidth,
        padding,
        setPadding,
        underlineLinks,
        setUnderlineLinks,
        linkColor,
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
