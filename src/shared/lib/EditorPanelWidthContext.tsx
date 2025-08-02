import React, { createContext, useContext, useState } from 'react'

const EditorPanelWidthContext = createContext<{
	isWide: boolean
	setIsWide: (v: boolean) => void
}>({
	isWide: false,
	setIsWide: () => {}
})

export const usePanelWidth = () => useContext(EditorPanelWidthContext)

export const EditorPanelWidthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [isWide, setIsWide] = useState(false)
	return (
		<EditorPanelWidthContext.Provider value={{ isWide, setIsWide }}>
			{children}
		</EditorPanelWidthContext.Provider>
	)
}
