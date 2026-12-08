
import { simplifiedTitleResponse } from "../utils/simplifiedResponse.js";

export const titleApiResponseService = (data)=>{

    console.log("Title Api  Response Service");

    let query;

    if (data?.status === false) {

        console.log(data?.status,"DATA in homeapi response");

        throw new Error(
            data?.message ||
            "RapidAPI request failed"
        );
    }

    if(data != null){

         query = data;
    }


    return simplifiedTitleResponse(query);

}

