import { useCallback } from "react"
import {
	PauseIcon,
	PlayIcon,
	ResetIcon,
	TrackNextIcon,
} from "@radix-ui/react-icons"
import { useTimerContext } from "../Hooks/Context"

const Controls = () => {
	const {
		isPlaying,
		setIsPlaying,
		counter,
		longBreakInt,
		timerState,
		setTimerState,
		setCounter,
		time,
		setDisplayTime,
	} = useTimerContext()
	const handleTimerStateChange = useCallback(() => {
		if (timerState == "focus") {
			if (counter === longBreakInt) setTimerState("longbreak")
			else setTimerState("shortbreak")
		} else if (timerState === "shortbreak") {
			setCounter(c => c + 1)
			setTimerState("focus")
		} else if (timerState === "longbreak") {
			setTimerState("focus")
			setCounter(1)
		}
	}, [timerState])
	const handleReset = useCallback(() => {
		setDisplayTime({ ...time })
		setIsPlaying(false)
	}, [time])
	const handlePlayPause = useCallback(() => {
		setIsPlaying(c => !c)
	}, [])
	return (
		<div className="controls">
			<div>
				<button
					type="button"
					className="icon-btn"
					onClick={handleReset}
					aria-label="Reset timer"
				>
					<ResetIcon />
				</button>
			</div>
			<div>
				<button
					type="button"
					className="icon-btn is-primary"
					onClick={handlePlayPause}
					aria-label={isPlaying ? "Pause timer" : "Start timer"}
				>
					{isPlaying ? <PauseIcon /> : <PlayIcon />}
				</button>
			</div>
			<div>
				<button
					type="button"
					className="icon-btn"
					onClick={handleTimerStateChange}
					aria-label="Skip to next interval"
				>
					<TrackNextIcon />
				</button>
			</div>
		</div>
	)
}

export default Controls
