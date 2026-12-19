
import { useQuery } from "@tanstack/react-query";

import { AutoComplete } from "src/api/apiCalling";


export const useAutoCompleteData = (input) => {

    return useQuery({
            queryKey :["autoComplete",input],
            queryFn : async () => {
                const data = await AutoComplete(input);
                console.log(data,"HOOKS AUTOCOMPLETE")
                return data;
            },

            staleTime: 30 * 60 * 1000,

        });
    

}
