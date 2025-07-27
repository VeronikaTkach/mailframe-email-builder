import EmailEditor from '../widgets/EmailEditor'

export const EditorPage = () => {
	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				height: '100vh',
				overflow: 'hidden',
				background: '#282c34'
			}}
		>
			<EmailEditor />
		</div>
	)
}
