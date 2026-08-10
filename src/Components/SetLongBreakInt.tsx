import { ChevronDownIcon, ChevronUpIcon } from "@radix-ui/react-icons"
import { useTimerContext } from "../Hooks/Context"

const SetLongBreakInt = () => {
	const { longBreakInt, setLongBreakInt } = useTimerContext()

	const handleIncr = () => {
		if (longBreakInt > 19) return
		setLongBreakInt(c => c + 1)
	}
	const handleDecr = () => {
		if (longBreakInt < 1) return
		setLongBreakInt(c => c - 1)
	}

	return (
		<div className="setting-row">
			<p className="subtitle1">Long Break Interval</p>
			<div className="btn-group" role="group" aria-label="Set Long break Interval">
				<button
					type="button"
					className="btn"
					onClick={handleDecr}
					aria-label="Decrease long break interval"
				>
					<ChevronDownIcon />
				</button>
				<button type="button" className="btn" disabled>
					<span className="btn-value">{longBreakInt}</span>
				</button>
				<button
					type="button"
					className="btn"
					onClick={handleIncr}
					aria-label="Increase long break interval"
				>
					<ChevronUpIcon />
				</button>
			</div>
		</div>
	)
}

export default SetLongBreakInt
