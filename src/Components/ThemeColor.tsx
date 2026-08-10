import { useCallback } from "react"
import { Slider } from "radix-ui"
import { useTimerContext } from "../Hooks/Context"

const hslArray = Array(360)
	.fill(0)
	.map((_, i) => `hsl(${i},100%,50%)`)

const railGradient = `linear-gradient(to right,${hslArray})`

const ThemeColor = () => {
	const { themeClr, setThemeClr } = useTimerContext()

	const clr = `hsl(${themeClr},60%,65%)`

	const handleClrChange = useCallback((value: number[]) => {
		setThemeClr(value[0])
	}, [])

	return (
		<>
			<p className="subtitle1">Theme Color</p>
			<Slider.Root
				className="slider hue-slider"
				value={[themeClr]}
				step={1}
				min={0}
				max={360}
				onValueChange={handleClrChange}
			>
				<Slider.Track
					className="slider-track"
					style={{ background: railGradient }}
				>
					<Slider.Range className="slider-range" />
				</Slider.Track>
				<Slider.Thumb
					className="slider-thumb"
					style={{ backgroundColor: clr }}
					aria-label="Set Theme Color"
				>
					<span className="slider-label" style={{ backgroundColor: clr }}>
						{themeClr}
					</span>
				</Slider.Thumb>
			</Slider.Root>
		</>
	)
}

export default ThemeColor
