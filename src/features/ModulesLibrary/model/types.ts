export interface Module {
	id: string
	name: string
	description?: string
	thumbnail?: string
}

export interface ModulesListProps {
	onModuleSelect?: (module: Module) => void
}
