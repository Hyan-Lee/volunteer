import axios from 'axios';
const instance = axios.create({
	/* baseURL: 'http://192.168.153.57:8080', */
	/* baseURL: 'https://apifoxmock.com/m1/5757603-5440867-default', */
	 baseURL: 'http://localhost:8080',  
	timeout: 30000,
	headers: {
		'Content-Type': 'application/json'
	}
});


instance.interceptors.request.use(
	config => {
		const token = uni.getStorageSync('userToken');
		if (token) {
			console.log(token)
			config.headers.Authorization = token;
		}
		return config;
	},
	error => {
		return Promise.reject(error);
	}
);


instance.interceptors.response.use(
	response => {
		return response.data;
	},
	error => {
		return Promise.reject(error);
	}
);

export default instance;