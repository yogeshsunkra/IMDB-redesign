import Title from "../models/title.model.js";
import axios from "axios";
import { titleApiResponseService } from '../services/titleApiResponseService.js';
import {optimizeResponseImage} from '../services/imageOptimizationService.js'


const titleController = async (req, res) => {
    try {
        const { id } = req.params;

        // Check cache
        let title = await Title.findOne({ id });

        if (title) {
            

             let clientResponse = await optimizeResponseImage(title);


            console.log(clientResponse);

            return res.status(200).json(clientResponse._doc);
        }

        console.log("Title not found. Fetching from API...");

        const requests = [
            {
                name: "titleOverview",
                url: `https://imdb236.p.rapidapi.com/api/imdb/${id}`,
                key: "overview",
            },
            {
                name: "similarTitle",
                url: `https://imdb236.p.rapidapi.com/api/imdb/${id}/similar`,
                // Verify endpoint
                key: "similarTitle",
            },

        ];

        // Fetch all APIs in parallel
        const responses = await Promise.allSettled(
            requests.map(async (request) => {

                console.log(request.url, "REQUEST URL");
                console.log(typeof request.url, "TYPE OF");


                const options = {
                    method: 'GET',
                    url: request.url,
                    headers: {
                        "x-rapidapi-key": process.env.API_KEY,
                        'x-rapidapi-host': 'imdb236.p.rapidapi.com',
                        'Content-Type': 'application/json'
                    },
                };
                const response = await axios.request(options);
                console.log(response.data, "Result");
                const result = response.data;



                return {
                    key: request.key,
                    data: result,
                };
            })
        );

        // Store all responses in one object
        const titleData = {};

        responses.forEach((result) => {
            if (result.status === "fulfilled") {
                titleData[result.value.key] = result.value.data;
            } else {
                console.error("Request Failed:", result.reason?.response?.data || result.reason);

                // Optional: keep failed requests as null
                titleData[reason] = result.reason;
                
            }
        });


        title = new Title({
            id,
            data: titleApiResponseService(titleData),

        });

        await title.save();


        let clientResponse = await optimizeResponseImage(title);
        console.log(clientResponse);

        return res.status(200).json(clientResponse._doc);


    } catch (err) {

        console.log("Controller Error")
        console.error("AXIOS ERROR:", err.response?.data || err.message);

        return res.status(500).json({
            success: false,
            error: err.response?.data || err.message,
            status: err.status
        });
    }
};

export default titleController;