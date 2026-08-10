import React, { useState, useContext, useEffect } from "react"
import { sounds } from "../Helpers/sounds"
import { SoundContext } from "../Types/context"

type Props = {
	children: React.ReactNode
}

const soundContext = React.createContext({} as SoundContext)

const Sound = ({ children }: Props) => {
	const [sound, setSound] = useState(sounds[0].audio)
	const [volume, setVolume] = useState(50)

	// Kept here rather than in <Volume />, so the level survives closing Settings.
	useEffect(() => {
		sounds.forEach(i => (i.audio.volume = volume / 100))
	}, [volume])

	return (
		<soundContext.Provider value={{ sound, setSound, volume, setVolume }}>
			{children}
		</soundContext.Provider>
	)
}

export const useSoundContext = () => useContext(soundContext)

export default Sound
