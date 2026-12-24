"use strict";

/** Amount formatting helpers. */
function formatAmount(amount, currency) {
    return amount.toFixed(2) + ' ' + currency;
}
/** Old formatter (exported, never used). */
function formatAmountLegacy(amount) {
    return String(Math.round(amount));
}

module.exports = {
	formatAmount,
	formatAmountLegacy
};
