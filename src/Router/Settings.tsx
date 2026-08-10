import { useState } from "react"
import { Dialog, Separator, VisuallyHidden } from "radix-ui"
import { GearIcon } from "@radix-ui/react-icons"
import TimeInput from "../Components/TimeInput"
import SetLongBreakInt from "../Components/SetLongBreakInt"
import AutoStart from "../Components/AutoStart"
import ThemeColor from "../Components/ThemeColor"
import ThemeMode from "../Components/ThemeMode"
import Notification from "../Components/Notification"
import Volume from "../Components/Volume"

const Settings = () => {
	const [open, setOpen] = useState(false)

	return (
		<Dialog.Root open={open} onOpenChange={setOpen}>
			<Dialog.Trigger asChild>
				<button
					type="button"
					className="icon-btn settings-btn"
					aria-label="Timer Settings"
				>
					<GearIcon />
				</button>
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay className="dialog-overlay" />
				<Dialog.Content className="dialog-content">
					<Dialog.Title className="dialog-title">Settings</Dialog.Title>
					<VisuallyHidden.Root asChild>
						<Dialog.Description>
							Set Timer duration and theme
						</Dialog.Description>
					</VisuallyHidden.Root>
					<section className="dialog-body">
						<p className="subtitle1">
							Duration <span className="caption">(Minutes)</span>
						</p>
						<div className="time-input">
							<TimeInput />
						</div>
						<Separator.Root className="separator" />
						<SetLongBreakInt />
						<Separator.Root className="separator" />
						<AutoStart />
						<Separator.Root className="separator" />
						<ThemeColor />
						<Separator.Root className="separator" />
						<ThemeMode />
						<Separator.Root className="separator" />
						<Notification />
						<Volume />
					</section>
					<div className="dialog-actions">
						<Dialog.Close asChild>
							<button type="button" className="btn btn--outlined">
								OK
							</button>
						</Dialog.Close>
					</div>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	)
}

export default Settings
