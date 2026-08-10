import React from "react"
import { useTimerContext } from "../Hooks/Context"

type FieldProps = {
	id: string
	label: string
	value: number
	min: number
	max: number
	onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const Field = ({ id, label, value, min, max, onChange }: FieldProps) => (
	<div className="field">
		<label className="field-label" htmlFor={id}>
			{label}
		</label>
		<input
			className="field-input"
			id={id}
			type="number"
			min={min}
			max={max}
			value={value}
			onChange={onChange}
		/>
	</div>
)

const TimeInput = () => {
	const { time, setTime } = useTimerContext()
	const handleFocusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.value === "" || e.target.valueAsNumber === 0)
			e.target.value = "1"
		if (e.target.valueAsNumber > 1440) {
			e.target.value = "1440"
		}
		setTime(c => ({ ...c, focus: Math.ceil(e.target.valueAsNumber) * 60 }))
	}
	const handleShortBreakChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.value === "" || e.target.valueAsNumber === 0)
			e.target.value = "1"
		if (e.target.valueAsNumber > 60) e.target.value = "60"
		setTime(c => ({
			...c,
			shortbreak: Math.ceil(e.target.valueAsNumber) * 60,
		}))
	}
	const handleLongBreakChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.value === "" || e.target.valueAsNumber === 0)
			e.target.value = "1"
		if (e.target.valueAsNumber > 90) e.target.value = "90"
		setTime(c => ({
			...c,
			longbreak: Math.ceil(e.target.valueAsNumber) * 60,
		}))
	}
	return (
		<>
			<Field
				id="focus-time"
				label="Focus"
				value={time.focus / 60}
				min={1}
				max={1440}
				onChange={handleFocusChange}
			/>
			<Field
				id="short-break-time"
				label="Short Break"
				value={time.shortbreak / 60}
				min={1}
				max={60}
				onChange={handleShortBreakChange}
			/>
			<Field
				id="long-break-time"
				label="Long Break"
				value={time.longbreak / 60}
				min={1}
				max={90}
				onChange={handleLongBreakChange}
			/>
		</>
	)
}

export default TimeInput
