/// <reference types="@valenced/themes-api" />

import type { FontVariant } from "@valenced/themes-api/types"

export default plugin({
	preInit: ({ themes }) => {
		const fontPath = "assets/fonts/FiraCode.ttf"
		const weights = [
			{ style: "Normal", weight: 400, axis: 400 },
			{ style: "Medium", weight: 500, axis: 500 },
			{ style: "Semibold", weight: 600, axis: 600 },
			{ style: "Bold", weight: 700, axis: 700 },
			{ style: "ExtraBold", weight: 800, axis: 700 },
		]

		const families: Record<string, FontVariant[]> = {}
		for (const { style, weight, axis } of weights) {
			const regular = { path: fontPath, weight, axes: { wght: axis } }
			families[`ggsans-${style}`] = [regular, { ...regular, italic: true }]
		}

		themes.registerGroup("fira-code", {
			name: "Fira Code",
			description: "Fira Code font packs",
		})

		themes.registerFontPack("fira-code", "fira-code", {
			name: "Fira Code",
			description: "Variable font replacing Discord's default UI font",
			families,
		})
	},
})
