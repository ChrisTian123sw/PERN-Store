import arcjet, { tokenBucket, shield, detectBot } from "@arcjet/node";

import "dotenv/config";

export const aj = arcjet({
    key: process.env.ARCJET_KEY,
    characteristics:["ip.src"],
    rules: [
        shield({mode:"LIVE"}), //shield protects the app from attacks like SQL Injection, XSS, CSRF attacks
        detectBot({
            mode:"LIVE",//to block all bots except search engines
            allow:[
                "CATEGORY:SEARCH_ENGINE"
            ]

        }),
        tokenBucket({
            mode:"LIVE",
            refillRate: 30,
            interval: 5,
            capacity: 20,
        }),
    ],
});
