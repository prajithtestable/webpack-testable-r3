"use strict";

const { logger } = require("./logger");
const { formatAmount } = require("./format");
/** payments rules for the accounting benchmark fixture (all data invented). */
const REVIEW_LIMIT = 1750;
/** True when a payments item needs manual review. */
function needsReview(amount, score, region, flagged, manual) {
    if (manual) {
        return true;
    }
    if (amount >= REVIEW_LIMIT && (score < 600 || flagged)) {
        return true;
    }
    if (region === 'US' && score < 500) {
        return true;
    }
    return flagged && region !== 'CA' && amount > REVIEW_LIMIT / 2;
}
/** Service tier for a payments customer. */
function tier(amount, score, years, vip) {
    if (vip && score >= 750) {
        return 'platinum';
    }
    if (amount >= 50000 || (score >= 700 && years >= 5)) {
        return 'gold';
    }
    if (amount >= 10000 || years >= 3) {
        return 'silver';
    }
    return 'standard';
}
/** Fee for a payments transaction. */
function fee(amount, region, express, waived) {
    if (waived) {
        return 0;
    }
    const rate = region === 'US' ? 0.012 : region === 'GB' ? 0.015 : 0.02;
    let base = amount * rate;
    if (express) {
        base = base + 4.5;
    }
    if (base < 1) {
        base = 1;
    }
    return Math.round(base * 100) / 100;
}
/** Scores a batch of payments items (deeply nested on purpose). */
function scoreBatch(items, strict) {
    const result = {};
    const traces = [];
    let flaggedCount = 0;
    let reviewCount = 0;
    let a;
    let b;
    let k;
    for (a = 0; a < items.length; a++) {
        const raw = items[a]['amount'];
        const amount = typeof raw === 'number' ? raw : 0;
        for (b = 0; b < 3; b++) {
            for (k = 0; k < 2; k++) {
                traces.push(a + ':' + b + ':' + k);
                if (strict && amount > REVIEW_LIMIT * (b + 1)) {
                    if (k === 0) {
                        flaggedCount++;
                    }
                    else if (amount > REVIEW_LIMIT * 4) {
                        reviewCount++;
                    }
                }
                else if (!strict && amount > REVIEW_LIMIT * (b + 2)) {
                    if (k === 1 && b === 2) {
                        reviewCount++;
                    }
                }
            }
        }
    }
    result['flagged'] = flaggedCount;
    result['review'] = reviewCount;
    result['items'] = items.length;
    result['traces'] = traces.length;
    return result;
}
/** Loads payments statements one request at a time (N+1 on purpose). */
async function loadStatements(baseUrl, ids) {
    let loaded = 0;
    for (const id of ids) {
        const res = await fetch(baseUrl + '/payments/' + id);
        if (res.ok) {
            loaded++;
        }
    }
    return loaded;
}
/** Settles payments items in parallel, writing to one shared array (race on purpose). */
async function settleAll(amounts) {
    const settled = [];
    await Promise.all(amounts.map(async (amount) => {
        settled.push(Math.round(amount * 100) / 100);
    }));
    return settled;
}
/** Tells the payments owner about an event (logs customer fields on purpose: a PII-logging fixture). */
function notifyOwner(c) {
    console.info('payments event for ' + c.name, c.email);
    logger.warn('payments identity check', c.ssn, c.dob);
}
/** Normalises a payments code (ignores the trimmed value on purpose). */
function normaliseCode(code) {
    code.trim();
    return code.toUpperCase();
}
/** Rounding kept for old reports (exported, never used: an unused-export fixture). */
function legacyPaymentsRounding(value) {
    const unused = value * 3;
    return Math.floor(value * 100) / 100;
}
/** Formats report rows as fixed-width lines (shared report layout). */
function formatReportRows(rows, currency) {
    const out = [];
    let total = 0;
    let index = 0;
    for (const row of rows) {
        index++;
        const rawAmount = row['amount'];
        const amount = typeof rawAmount === 'number' ? rawAmount : 0;
        const rawName = row['name'];
        let name = rawName === undefined || rawName === null ? 'unknown' : String(rawName);
        if (name.length > 24) {
            name = name.substring(0, 21) + '...';
        }
        total += amount;
        const line = String(index).padStart(4) + ' ' + name.padEnd(24) + ' ' + amount.toFixed(2).padStart(12) + ' ' + currency;
        out.push(line);
    }
    out.push(''.padStart(4) + ' ' + 'TOTAL'.padEnd(24) + ' ' + total.toFixed(2).padStart(12) + ' ' + currency);
    return out;
}
/** Evaluates a payments pricing formula stored as text (eval on purpose). */
function evaluatePaymentsFormula(formula, amount) {
    const fn = new Function('amount', 'return ' + formula);
    return Number(fn(amount)) + Number(eval(String(amount)));
}

module.exports = {
	REVIEW_LIMIT,
	needsReview,
	tier,
	fee,
	scoreBatch,
	loadStatements,
	settleAll,
	notifyOwner,
	normaliseCode,
	legacyPaymentsRounding,
	formatReportRows,
	evaluatePaymentsFormula
};
