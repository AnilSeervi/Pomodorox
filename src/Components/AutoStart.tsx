import { ToggleGroup } from "radix-ui"
import { CheckIcon, Cross2Icon } from "@radix-ui/react-icons"
import { useTimerContext } from "../Hooks/Context"

const AutoStart = () => {
	const { autoStart, setAutoBreak, autoBreak, setAutoStart } = useTimerContext()
	const handleBreakChange = (newValue: string) => {
		if (newValue !== "") {
			setAutoBreak(!!parseInt(newValue))
		}
	}
	const handleStartChange = (newValue: string) => {
		if (newValue !== "") {
			setAutoStart(!!parseInt(newValue))
		}
	}
	return (
		<>
			<div className="setting-row setting-row--tight">
				<p className="subtitle1">Auto Start Breaks</p>
				<ToggleGroup.Root
					type="single"
					className="toggle-group"
					value={autoBreak ? "1" : "0"}
					onValueChange={handleBreakChange}
					aria-label="Auto Start Breaks"
				>
					<ToggleGroup.Item className="toggle-item" value="0" aria-label="Off">
						<Cross2Icon />
					</ToggleGroup.Item>
					<ToggleGroup.Item className="toggle-item" value="1" aria-label="On">
						<CheckIcon />
					</ToggleGroup.Item>
				</ToggleGroup.Root>
			</div>
			<div className="setting-row">
				<p className="subtitle1">Auto Start Pomodoros</p>
				<ToggleGroup.Root
					type="single"
					className="toggle-group"
					value={autoStart ? "1" : "0"}
					onValueChange={handleStartChange}
					aria-label="Auto Start Pomodoros"
				>
					<ToggleGroup.Item className="toggle-item" value="0" aria-label="Off">
						<Cross2Icon />
					</ToggleGroup.Item>
					<ToggleGroup.Item className="toggle-item" value="1" aria-label="On">
						<CheckIcon />
					</ToggleGroup.Item>
				</ToggleGroup.Root>
			</div>
		</>
	)
}

export default AutoStart
