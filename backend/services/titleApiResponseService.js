
import { simplifiedTitleResponse } from "../utils/simplifiedResponse.js";

export const titleApiResponseService = (data)=>{

   

    let query;

    if (data?.status === false) {

        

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

