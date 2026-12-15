import axios from "axios";
import sharp from "sharp";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

import {
    HeadObjectCommand,
    PutObjectCommand,
} from "@aws-sdk/client-s3";

import s3 from "../config/s3.js";
import { generateImageHash } from "../utils/generateImageHash.js";

const downloadImage = async (imageUrl) => {



    try {

        const response = await axios.get(imageUrl, {
            responseType: "arraybuffer",
            timeout: 15000,
            maxContentLength: 20 * 1024 * 1024,
        })

        return Buffer.from(response.data);

    }
    catch (error) {

        console.error(error.message);
        return imageUrl;

    }



}


const convertToWebP = async (imageBuffer) => {

    if (!Buffer.isBuffer(imageBuffer) || !imageBuffer.length) {
        return null;
    }

    try {

        const metadata = await sharp(imageBuffer).metadata();

        if (!metadata.width || !metadata.height) {
            return null;
        }

        return await sharp(imageBuffer)
            .rotate()
            .webp({
                quality: 80,
                effort: 4,
            })
            .toBuffer();

    }
    catch (error) {
        console.error("Sharp Error:", error.message);
        return null;
    }
};



const uploadImage = async (imageBuffer, s3Key) => {
    console.log("uploadImage")
    await s3.send(
        new PutObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: s3Key,
            Body: imageBuffer,
            ContentType: "image/webp",
            CacheControl: "public, max-age=3156000, immutable",
        })
    )
}

const checkImageExists = async (s3Key) => {

    try {
        await s3.send(
            new HeadObjectCommand({
                Bucket: process.env.AWS_BUCKET_NAME,
                Key: s3Key,
            })
        )
        return true;
    }
    catch (error) {
        if (error.$metadata?.httpStatusCode === 404) {
            return false;
        }

        throw error;
    }



}



const getImageUrl = async (s3Key) => {

    if (!s3Key) {
        throw new Error("S3 Key is required");
    }

    const command = new GetObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: s3Key,
    });

    const signedUrl = await getSignedUrl(s3, command, {
        expiresIn: 3600,
    });


    return signedUrl;
};



export const optimizeImage = async ({ url, hash }) => {
    if (!url) {
        return null;
    }

    if (url && !hash) {



        hash = generateImageHash(url);
    }

    const s3Key = `imdb/${hash}.webp`;


    try {

        // 1. Check whether the image already exists
        
        const exists = await checkImageExists(s3Key);


        // 2. Reuse the existing image
        if (exists) {
            
            return await getImageUrl(s3Key)
        }

        // 3. Download the original image
        
        const originalBuffer = await downloadImage(url);


        // 4. Convert the image into WebP
        if (!originalBuffer) {

            return url

        }


        const webpBuffer = await convertToWebP(originalBuffer);

        // 5. Upload the optimized image to S3
        
        await uploadImage(webpBuffer, s3Key);

        // 6. Return the optimized image URL
       
        return getImageUrl(s3Key);

    }
    catch (error) {

        console.error("Image Optimization Failed:", error.message);
        return url;

    }


};