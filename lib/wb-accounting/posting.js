"use strict";

// posting and settlement need each other: an import cycle on purpose
const settlement = require("./settlement");

/** Opening balance of the ledger. */
exports.openingBalance = function openingBalance() {
	return 1250;
};

/** Posts entries with the pending total. */
exports.postEntries = function postEntries(entries) {
	let total = 0;
	for (const e of entries) {
		total += e;
	}
	return total + settlement.pendingTotal(entries);
};
