import React from "react";
import axios from "axios";


export const AutoComplete = async (input) => {


	console.log("AutoComplete API CALL")

	//Api Call 


	const options = {
		method: 'GET',
		url: 'https://imdb-com.p.rapidapi.com/auto-complete',
		params: { query: input },
		headers: {
			'x-rapidapi-key': '39870e17b3mshfb238bcfd1a9944p199473jsneaa09393eaf2',
			'x-rapidapi-host': 'imdb-com.p.rapidapi.com',
			'Content-Type': 'application/json'
		}
	};

	try {
		const response = await axios.request(options);
		console.log(response.data);
		const data = response?.data?.data
		return data
	} catch (error) {
		console.error(error);
	}




}







export const homePageSections = async (key) => {

	try {
		console.log(key, "API KEY ")
		const response = await axios.get(`http://localhost:5000/api/v1/home_page/${key}`);

		const data = await response.data;


		console.log("data fetched ", data);
		return data;
	} catch (error) {
		console.error(error, "NOW");
		throw error;
	}



}
export const celebData = async (id) => {

	try {
		const response = await axios.get(`http://localhost:5000/api/v1/person/${id}`);

		const data = await response.data;
		console.log("data fetched");
		return data;
	} catch (error) {
		console.error(error, "NOW");
		throw error;
	}



}
export const titleData = async (id) => {

	try {
		const response = await axios.get(`http://localhost:5000/api/v1/title/${id}`);

		const data = await response.data;
		console.log("data fetched");
		return data;
	} catch (error) {
		console.error(error, "NOW");
		throw error;
	}



}