import {
	defineStore
} from 'pinia'
import {
	ref,
	computed,
	reactive
} from 'vue'

// 1. 定义并导出仓库
export const useUserStore = defineStore('user', () => {
	// 2. 定义状态
	// 用户数据
	const userInfo = ref({
		id:0,
		username:"",
		password:"",
		headImg:"",
		email:""
	})
	// 用户地址信息
	const adresInfo = ref({
		
	})
	// 3. 对应的getter:用computed,对应选项式API的getters
	// const getUserInfo = computed(() => {
	// 	// return userInfo.value  
	// })
	// 4. 定义action:用普通函数(支持同步/异步),对应选项式API的actions
	const setUserInfo = (e) => {
		userInfo.value.id = e.id
		userInfo.value.username = e.username
		userInfo.value.password = e.password
		userInfo.value.headImg = e.headImg
		userInfo.value.email = e.email
		uni.setStorageSync("userInfo",e)
	}
	const setAdresInfo = (e) => {
		adresInfo.value = e
	}
	// 5. 导出状态
	return {
		userInfo,
		setUserInfo,
		adresInfo,
		setAdresInfo
	}
})