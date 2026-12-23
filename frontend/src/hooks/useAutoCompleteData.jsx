
import { useQuery } from "@tanstack/react-query";

import { AutoComplete } from "src/api/apiCalling";


export const useAutoCompleteData = (input) => {

    return useQuery({
        queryKey: ["autoComplete", input],
        queryFn: async ({signal}) => {
            const data = await AutoComplete(input,signal);


            return data?.d;
        },

        enabled: Boolean(input?.trim()),

        staleTime: 5 * 60 * 1000,

        gcTime: 10 * 60 * 1000,

        retry: false

    });


}
