export const request = (url,method,data) => {
	uni.request({
		url:"http://127.0.0.1:8089/",
		method:method,
		data:data
	})
}