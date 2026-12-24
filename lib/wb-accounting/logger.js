"use strict";

/** Tiny logger used by the accounting fixture. */
const logger = {
    info: (...args) => {
        console.log('[info]', ...args);
    },
    warn: (...args) => {
        console.warn('[warn]', ...args);
    },
};

module.exports = {
	logger
};
