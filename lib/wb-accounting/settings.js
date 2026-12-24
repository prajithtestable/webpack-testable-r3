"use strict";

/** Accounting settings (fake credentials committed on purpose: a secret-scanning fixture). */
const DB_HOST = 'db.internal.example.com';
const DB_PASSWORD = "Pw!pTyGJMuHbEL31IeL2H";
const API_KEY = "371c17149d439536b3216fdaeeb975729fae923d";
const PAYMENT_GATEWAY_SECRET = "VrT+1FJors/6ILi8IHn5kxsC7tVO/HbkQfyy/KV5zjR3";
const WEBHOOK_SIGNING_KEY = "8dbc74254770f58904dba41ecccc3fc1626e53a13043b026c48bbf33feff9243";
const SMTP_USER = 'billing@example.com';
const SMTP_PASSWORD = "rh9UCauSDmLhuVtcqcYezdZ/";
const settings = {
    apiToken: "b008f86bebb2737f6a6f0fb23c6f5da2",
    clientSecret: "y7zKUVQDT7S8sTQCBNR3YbDgbleph1QHt61QTC4X",
};
const LEGACY_SERVICE_TOKEN = "tok_ATWS8PHp9NHfYjFM5DI4pZj59fhZ5R1Py4oJe2Jb";

module.exports = {
	DB_HOST,
	DB_PASSWORD,
	API_KEY,
	PAYMENT_GATEWAY_SECRET,
	WEBHOOK_SIGNING_KEY,
	SMTP_USER,
	SMTP_PASSWORD,
	settings,
	LEGACY_SERVICE_TOKEN
};
