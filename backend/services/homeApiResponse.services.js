
import { simplifiedHomePageResponse } from '../utils/simplifiedResponse.js';

export const homeApiResponseService = (data,key) => {

  


      if (data?.status === false) {


        throw new Error(
            data?.message ||
            "RapidAPI request failed"
        );
    }

  

  let query ;

  switch (key) {
    case 'week-top-ten':
      query = data?.data;
      
      break;
    case 'born-today':
      query = data?.data?.list;
      
      break;
    case 'popular-celebrities':
      query = data?.data?.list ?? data?.data?.celebrities ?? data?.data;
      
      break;
    case 'fan-fav':
      query = data?.data?.list;
      
      break;
    case 'streaming':
      query = data?.data;
      
      break;
  
    default:
      throw error("No Data Avaliable");
      break;
  }

  return simplifiedHomePageResponse(query);

    
}
