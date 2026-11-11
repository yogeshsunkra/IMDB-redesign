
import { simplifiedTitleResponse } from "../utils/simplifiedResponse.js";

export const titleApiResponseService = (data)=>{

    console.log(data,"API Response Celeb");

    if (data?.status === false) {

        console.log(data.status,"DATA in homeapi response");

        throw new Error(
            data?.message ||
            "RapidAPI request failed"
        );
    }

    let query = data;


    return simplifiedTitleResponse(query);

}

