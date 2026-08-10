import { useEffect } from "react"
import { useTimerContext } from "./Hooks/Context"
import useMediaQuery from "./Hooks/useMediaQuery"
import Home from "./Router/Home"

function App() {
	const { dark, setDark, root } = useTimerContext()
	const media = useMediaQuery("(prefers-color-scheme: dark)")

	useEffect(() => {
		if (localStorage.getItem("dark") === null) {
			setDark(media ? 1 : 0)
		}
	}, [media])

	// Kept here, not in <ThemeMode />, so the mode is applied even while
	// Settings is closed.
	useEffect(() => {
		root.dataset.theme = dark ? "dark" : "light"
		root.style.setProperty("--invert", `${dark ? 0 : 1}`)
	}, [dark])

	return <Home />
}

export default App
