import assert from "node:assert/strict";
import { test } from "node:test";
import registerBinate from "./index.ts";

const commands = new Map();
registerBinate({ registerCommand: (name, command) => commands.set(name, command) });

async function runCommand(args) {
	const notifications = [];
	await commands.get("binate").handler(args, {
		ui: { notify: (message, level) => notifications.push({ message, level }) },
	});
	return notifications;
}

const examples = [
	["XOR is binate in both variables", "0110", "x: binate | y: binate"],
	["AND is positive unate in both variables", "0001", "x: positive unate | y: positive unate"],
	["NOT x is negative unate in x and independent of y", "1100", "x: negative unate | y: independent"],
	["Constant zero is independent of both variables", "0000", "x: independent | y: independent"],
	["Three-variable parity is binate in every variable", "01101001", "x: binate | y: binate | z: binate"],
	["Three-variable projection preserves variable order", "00110011", "x: independent | y: positive unate | z: independent"],
];

for (const [name, table, message] of examples) {
	test(name, async () => {
		assert.deepEqual(await runCommand(table), [{ message, level: "info" }]);
	});
}

test("Whitespace around a valid table is ignored", async () => {
	assert.deepEqual(await runCommand("  0110  "), [{ message: "x: binate | y: binate", level: "info" }]);
});

test("Missing, incomplete, spaced, and non-binary tables show a usage error", async () => {
	for (const input of ["", "010", "01 10", "01a0", "0101010101010101"]) {
		const notifications = await runCommand(input);
		assert.equal(notifications.length, 1);
		assert.equal(notifications[0].level, "error");
		assert.match(notifications[0].message, /Usage: \/binate/);
	}
});
