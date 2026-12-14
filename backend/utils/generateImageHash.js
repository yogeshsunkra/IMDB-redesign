import crypto from "crypto";

export const generateImageHash = (url) => {
    if (!url || typeof url !== "string") return null;


    return crypto.createHash('sha256').update(url).digest('hex');


}