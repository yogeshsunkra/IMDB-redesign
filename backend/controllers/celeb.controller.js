
import Person from "../models/celeb.model.js";
import axios from "axios";
import { celebApiResponseService } from "../services/celebApiResponseService.js";


const celebController = async (req, res) => {
    try {
        const { id } = req.params;

        

        // Check cache
        let person = await Person.findOne({ id });
        

        if (person) {

            return res.status(200).json(person);
        }


        const requests = [
            {
                name: "personOverview",
                url: `${process.env.CELEB_API_URL}/actor/get-overview`,
                key: "overview",
            },
            {
                name: "personKnownFor",
                url: `${process.env.CELEB_API_URL}/actor/get-know-for`,
                // Verify endpoint
                key: "knownFor",
            },
            {
                name: "awards",
                url: `${process.env.CELEB_API_URL}/actor/get-awards-summary`,
                key: "awards",
            },
            {
                name: "personQuotes",
                url: `${process.env.CELEB_API_URL}/actor/get-quotes`,
                key: "quotes",
            },
            {
                name: "personImages",
                url: `${process.env.CELEB_API_URL}/actor/get-images`,
                key: "images",
            },
        ];

        // Fetch all APIs in parallel
        const responses = await Promise.allSettled(
            requests.map(async (request) => {



                const options = {
                    method: 'GET',
                    url: request.url,
                    params: {
                        nconst: id
                    },
                    headers: {
                        "x-rapidapi-key": process.env.API_KEY,
                        'x-rapidapi-host': process.env.CELEB_API_HOST,
                        'Content-Type': 'application/json'
                    },
                };
                const response = await axios.request(options);
                
                const result = response.data;


                return {
                    key: request.key,
                    data: result,
                };
            })
        );

        // Store all responses in one object
        const personData = {};

        responses.forEach((result) => {
            if (result.status === "fulfilled") {
                personData[result.value.key] = result.value.data;
            } else {
                console.error("Request Failed:", result.reason?.response?.data || result.reason);

                // Optional: keep failed requests as null
                personData[result.reason] = null;
            }
        });



        // Save to MongoDB
        person = new Person({
            id,
            data: celebApiResponseService(personData),

        });

        await person.save();


        
        return res.status(200).json(person);

    } catch (err) {
        console.error("AXIOS ERROR:", err.response?.data || err.message);

        return res.status(500).json({
            success: false,
            error: err.response?.data || err.message,
        });
    }
};

export default celebController;