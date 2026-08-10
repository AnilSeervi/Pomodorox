import { Select } from "radix-ui"
import { ChevronDownIcon, ChevronUpIcon } from "@radix-ui/react-icons"
import { sounds } from "../Helpers/sounds"
import { useSoundContext } from "../Hooks/Sound"

const Notification = () => {
	const { setSound, sound } = useSoundContext()
	const selected = String(Math.max(sounds.findIndex(i => i.audio === sound), 0))

	const handleValueChange = (value: string) => {
		const next = sounds[Number(value)]
		sound.pause()
		sound.currentTime = 0
		void next.audio.play().catch(() => {})
		setSound(next.audio)
	}

	return (
		<div className="setting-row">
			<p className="subtitle1">Alarm Sound</p>
			<Select.Root value={selected} onValueChange={handleValueChange}>
				<Select.Trigger
					className="select-trigger"
					aria-label="Set Notification sound"
				>
					<Select.Value />
					<Select.Icon>
						<ChevronDownIcon />
					</Select.Icon>
				</Select.Trigger>
				<Select.Portal>
					<Select.Content
						className="select-content"
						position="popper"
						align="end"
						sideOffset={4}
						collisionPadding={10}
					>
						<Select.ScrollUpButton className="select-scroll-btn">
							<ChevronUpIcon />
						</Select.ScrollUpButton>
						<Select.Viewport className="select-viewport">
							{sounds.map((i, idx) => (
								<Select.Item className="select-item" key={i.text} value={String(idx)}>
									<Select.ItemText>{i.text}</Select.ItemText>
								</Select.Item>
							))}
						</Select.Viewport>
						<Select.ScrollDownButton className="select-scroll-btn">
							<ChevronDownIcon />
						</Select.ScrollDownButton>
					</Select.Content>
				</Select.Portal>
			</Select.Root>
		</div>
	)
}

export default Notification
