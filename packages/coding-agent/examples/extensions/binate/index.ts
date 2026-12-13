import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

type Polarity = "positive unate" | "negative unate" | "binate" | "independent";

export default function (pi: ExtensionAPI) {
	pi.registerCommand("binate", {
		description: "Classify variables in a Boolean truth table",
		handler: async (args, ctx) => {
			const table = args.trim();
			if (!/^(?:[01]{4}|[01]{8})$/.test(table)) {
				ctx.ui.notify("Usage: /binate <4 or 8 binary digits>. Example: /binate 0110 (XOR).", "error");
				return;
			}

			const variables = table.length === 4 ? ["x", "y"] : ["x", "y", "z"];
			const labels = variables.map((variable, index) => {
				const stride = table.length >> (index + 1);
				return `${variable}: ${classifyVariable(table, stride)}`;
			});
			ctx.ui.notify(labels.join(" | "), "info");
		},
	});
}

function classifyVariable(table: string, stride: number): Polarity {
	let rises = false;
	let falls = false;

	// Pair each row where the variable is 0 with the same row with that bit set.
	for (let row = 0; row < table.length; row++) {
		if ((row & stride) !== 0) continue;
		const before = table[row];
		const after = table[row + stride];
		rises ||= before === "0" && after === "1";
		falls ||= before === "1" && after === "0";
	}

	if (rises && falls) return "binate";
	if (rises) return "positive unate";
	if (falls) return "negative unate";
	return "independent";
}
