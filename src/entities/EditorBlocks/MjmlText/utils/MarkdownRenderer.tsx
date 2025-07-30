import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import type { MarkdownComponentProps } from './markdownStyles'
import { markdownStyles } from './markdownStyles'

interface MarkdownRendererProps {
	text: string
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ text }) => {
	// Компоненты для рендеринга Markdown
	const MarkdownComponents: Record<string, React.FC<MarkdownComponentProps>> = {
		ul: props => <ul style={markdownStyles.ul} {...props} />,
		ol: props => <ol style={markdownStyles.ol} {...props} />,
		li: props => <li style={markdownStyles.li} {...props} />,
		table: props => <table style={markdownStyles.table} {...props} />,
		th: props => <th style={markdownStyles.th} {...props} />,
		td: props => <td style={markdownStyles.td} {...props} />,
		p: props => <p style={markdownStyles.p} {...props} />,
		h1: props => <h1 style={markdownStyles.h1} {...props} />,
		h2: props => <h2 style={markdownStyles.h2} {...props} />,
		h3: props => <h3 style={markdownStyles.h3} {...props} />,
		h4: props => <h4 style={markdownStyles.h4} {...props} />,
		blockquote: props => <blockquote style={markdownStyles.blockquote} {...props} />,
		code: props => <code style={markdownStyles.code} {...props} />,
		pre: props => <pre style={markdownStyles.pre} {...props} />,
		thead: props => <thead style={markdownStyles.thead} {...props} />,
		tbody: props => <tbody style={markdownStyles.tbody} {...props} />,
		tr: props => <tr style={markdownStyles.tr} {...props} />
	}

	return (
		<ReactMarkdown remarkPlugins={[remarkGfm]} components={MarkdownComponents}>
			{text}
		</ReactMarkdown>
	)
}
