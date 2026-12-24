"use strict";

const posting = require("./posting");

/** Pending total of the negative entries (needs posting: an import cycle on purpose). */
exports.pendingTotal = function pendingTotal(entries) {
	let negatives = 0;
	for (const e of entries) {
		if (e < 0) {
			negatives += e;
		}
	}
	return Math.round((posting.openingBalance() + negatives) * 100) / 100;
};
