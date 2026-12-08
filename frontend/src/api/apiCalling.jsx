
import axios from "axios";



export const AutoComplete = async (input) => {



	//Api Call 


	const options = {
		method: 'GET',
		url: `${import.meta.env.VITE_RAPID_API_HOST}`,
		params: { query: input },
		headers: {
			'x-rapidapi-key': `${import.meta.env.VITE_API_KEY}`,
			'Content-Type': 'application/json'
		}
	};

	try {
		const response = await axios.request(options);
		
		const data = response?.data?.data
		return data
	} catch (error) {
		console.error(error);
		throw error
	}

}



export const homePageSections = async (key) => {

	try {

		console.log(import.meta.env.VITE_HOMEPAGE_URL,'env')
		const response = await axios.get(`${import.meta.env.VITE_HOMEPAGE_URL}/${key}`);

		const data = await response.data;

		return data;
	} catch (error) {
		
		throw error;
	}



}
export const celebData = async (id) => {

	try {
		const response = await axios.get(`${import.meta.env.VITE_CELEB_URL}/${id}`);

		const data = await response.data;
		
		return data;
	} catch (error) {
		console.error(error);
		throw error.message;
	}



}
export const titleData = async (id) => {

	try {
		const response = await axios.get(`${import.meta.env.VITE_TITLE_URL}/${id}`);

		const data = await response?.data;
		return data;
	} catch (error) {
		console.error(error);
		throw error;
	}



}