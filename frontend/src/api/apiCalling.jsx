
import axios from "axios";

export const AutoComplete = async (input, signal) => {



	//Api Call 
	try {

		const response = await axios.get(`${import.meta.env.VITE_AUTOCOMPLETE_URL}/${input}`,
			{
				signal
			}
		);

		const data = await response.data;

		return data;
	} catch (error) {

		console.log(error)

		throw error;
	}



}



export const homePageSections = async (key) => {

	try {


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