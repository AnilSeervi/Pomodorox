import { Slider } from "radix-ui"
import {
	SpeakerLoudIcon,
	SpeakerOffIcon,
	SpeakerQuietIcon,
} from "@radix-ui/react-icons"
import { useSoundContext } from "../Hooks/Sound"

const Volume = () => {
	const { sound, volume, setVolume } = useSoundContext()
	const isMuted = volume === 0

	const handleVolumeChange = (value: number[]) => {
		setVolume(value[0])
		void sound.play().catch(() => {})
	}

	const handleMuteButtonClick = () => {
		setVolume(0)
	}

	const handleMaxVolumeButtonClick = () => {
		setVolume(100)
	}

	return (
		<div className="volume-slider">
			<button
				type="button"
				className="icon-btn"
				onClick={handleMuteButtonClick}
				aria-label="Mute"
			>
				{isMuted ? <SpeakerOffIcon /> : <SpeakerQuietIcon />}
			</button>
			<Slider.Root
				className="slider"
				value={[volume]}
				step={1}
				min={0}
				max={100}
				onValueChange={handleVolumeChange}
			>
				<Slider.Track className="slider-track">
					<Slider.Range className="slider-range" />
				</Slider.Track>
				<Slider.Thumb className="slider-thumb" aria-label="Volume" />
			</Slider.Root>
			<button
				type="button"
				className="icon-btn"
				onClick={handleMaxVolumeButtonClick}
				aria-label="Maximum volume"
			>
				<SpeakerLoudIcon />
			</button>
		</div>
	)
}

export default Volume
