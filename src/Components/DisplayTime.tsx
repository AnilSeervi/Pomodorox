import { getTime } from "../Helpers/getTime"
import { useTimerContext } from "../Hooks/Context"
import { AppContext, Timer } from "../Types/context"

interface DisplayTimeProps extends Timer {
	counter: AppContext["counter"]
	longBreakInt: AppContext["longBreakInt"]
}

const DisplayTime = ({
	focus,
	shortbreak,
	longbreak,
	longBreakInt,
	counter,
}: DisplayTimeProps) => {
	const { timerState } = useTimerContext()
	return (
		<>
			<h1 id="display">
				{timerState === "focus"
					? getTime(focus)
					: timerState === "shortbreak"
					? getTime(shortbreak)
					: timerState === "longbreak"
					? getTime(longbreak)
					: 0}
			</h1>
			{!!+longBreakInt && (
				<p
					id="display_counter"
					className="subtitle1"
				>{`${counter}/${longBreakInt}`}</p>
			)}
		</>
	)
}

export default DisplayTime
