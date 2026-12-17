import {CookieOptions} from "express";
import { getEnv } from "./get-env";

export const ACCESS_TOKEN_COOKIE = "accessToken";

export const accessTokenCookieOption: CookieOptions = {

    httpOnly: true, // JS ne peut pas lire: une faille XSS ne pourra pas voler le token
    secure: getEnv("NODE_ENV") === "production", // HTTPS seulement, sauf sur localhost (HTTP)
    sameSite: "lax", // pas envoyé quand un AUTRE site déclenche un POST chez nous (CSRF)
    maxAge: 24 * 60 * 60 * 1000, // 1 jour /!\ LA MEME DUREE QUE LE expiresIn du token
}