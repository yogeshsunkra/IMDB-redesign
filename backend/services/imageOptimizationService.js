
import { optimizeImage } from './imageCacheService.js'
import pLimit from 'p-limit'

//shared concurrency limit
// const limit = pLimit(15);

export const optimizeResponseImage = async (data) => {


    if (Array.isArray(data)){
        return Promise.all(data.map(optimizeResponseImage))
    }

    if(!data || typeof data !== "object"){
        return data
    };

    if("url" in data && "hash" in data){
        if(!data.url || !data.hash){
            return data;
        }

        return await optimizeImage(data);
        

    }

    const entries = await Promise.all(

       Object.entries(data).map(async ([key,value]) => [
        key,
        await optimizeResponseImage(value),
       ])
        
    )

    
    return Object.fromEntries(entries);


}

