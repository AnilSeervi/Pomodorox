import { ToggleGroup } from "radix-ui"
import { MoonIcon, SunIcon } from "@radix-ui/react-icons"
import { useTimerContext } from "../Hooks/Context"

const ThemeMode = () => {
	const { dark, setDark } = useTimerContext()
	const handleThemeModeChange = (newValue: string) => {
		if (newValue !== "") {
			setDark(parseInt(newValue))
			localStorage.setItem("dark", newValue)
		}
	}
	return (
		<div className="setting-row">
			<p className="subtitle1">Theme Mode</p>
			<ToggleGroup.Root
				type="single"
				className="toggle-group"
				value={dark ? "1" : "0"}
				onValueChange={handleThemeModeChange}
				aria-label="Theme Mode"
			>
				<ToggleGroup.Item className="toggle-item" value="0" aria-label="Light">
					<SunIcon />
				</ToggleGroup.Item>
				<ToggleGroup.Item className="toggle-item" value="1" aria-label="Dark">
					<MoonIcon />
				</ToggleGroup.Item>
			</ToggleGroup.Root>
		</div>
	)
}

export default ThemeMode
