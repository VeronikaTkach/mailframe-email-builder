import dashUrl from './IconDash.svg'

export const IconDash = ({
	size = 's',
	className
}: {
	size?: 'xs' | 's' | 'm' | 'l'
	className?: string
}) => {
	const px = { xs: 12, s: 16, m: 20, l: 24 }[size] ?? 16
	return <img src={dashUrl} width={px} height={px} className={className} alt='' />
}
