
import axios from "axios";

const AutoComplete = async (req, res) => {


    try {

        const input = req.params;
        console.log(input,"INPUT");


        const options = {
            method: 'GET',
            url: 'https://imdb-com.p.rapidapi.com/auto-complete',
            params: { query: input },
            headers: {
                'x-rapidapi-key': `${process.env.API_KEY}`,
                'Content-Type': 'application/json'
            }
        };


        const response = await axios.request(options);

        const data = response?.data?.data

        return res.status(200).json(data)

    } catch (err) {

        console.error("AXIOS ERROR:", err.response?.data || err.message);

        return res.status(500).json({
            success: false,
            error: err.response?.data || err.message,
        });

    }


}

export default AutoComplete;

