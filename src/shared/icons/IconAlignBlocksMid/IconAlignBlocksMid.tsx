import alignBlocksMidUrl from './IconAlignBlocksMid.svg'

export const IconAlignBlocksMid = ({
	size = 's',
	className
}: {
	size?: 'xs' | 's' | 'm' | 'l'
	className?: string
}) => {
	const px = { xs: 12, s: 16, m: 20, l: 24 }[size] ?? 16
	return <img src={alignBlocksMidUrl} width={px} height={px} className={className} alt='' />
}
