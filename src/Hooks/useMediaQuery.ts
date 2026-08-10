import { useCallback, useSyncExternalStore } from "react"

const useMediaQuery = (query: string) => {
	const subscribe = useCallback(
		(onStoreChange: () => void) => {
			const mql = window.matchMedia(query)
			mql.addEventListener("change", onStoreChange)
			return () => mql.removeEventListener("change", onStoreChange)
		},
		[query]
	)

	return useSyncExternalStore(
		subscribe,
		() => window.matchMedia(query).matches,
		() => false
	)
}

export default useMediaQuery
