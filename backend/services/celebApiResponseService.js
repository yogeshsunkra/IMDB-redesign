import { simplifiedPersonResponse } from "../utils/simplifiedResponse.js";

export const celebApiResponseService = (data)=>{

    console.log(data,"API Response Celeb");

    if (data?.status === false) {

        console.log(data.status,"DATA in homeapi response");

        throw new Error(
            data?.message ||
            "RapidAPI request failed"
        );
    }

    let query = data;


    return simplifiedPersonResponse(query);

}

