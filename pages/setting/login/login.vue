<template>
	<view class="" style="width: 100vw;height: 70vh;position: relative;">
		<image src="/static/images/bg/2.jpg" mode="" style="width: 100%;height: 55%;"></image>
		<view class="" style="width:600rpx ;height: 400rpx;position: absolute;top:60%;left: 50%;transform: translate(-50%,-50%);z-index: 999;border-radius: 12rpx;background-color: rgba(1, 1, 1, 0.8);">
			<view class="login-form">
				<!-- 第一行：邮箱输入 + 发送验证码按钮 -->
				<view class="form-item flex items-center">
					<input class="input" type="text" placeholder="请输入邮箱" v-model="email"
						placeholder-class="placeholder-style" />
					<button class="verify-btn" :disabled="isCounting || !isEmailValid" @click="sendVerifyCode">
						{{ isCounting ? `${countDown}秒后重发` : '发送验证码' }}
					</button>
				</view>
			
				<!-- 第二行：验证码输入 -->
				<view class="form-item">
					<input class="input" type="text" placeholder="请输入验证码" v-model="verifyCode"
						placeholder-class="placeholder-style" />
				</view>
			
				<!-- 第三行：登录按钮 -->
				<button style="margin: 0;" type="primary" size="default" :disabled="!email || !verifyCode" @click="handleLogin">
					登录
				</button>
			</view>
		</view>
		
	</view>
	
</template>

<script setup>
	import {
		ref,
		computed,
		onUnmounted
	} from 'vue'
	import {
		useUserStore
	} from '@/store/user'
	import config from "/static/config/config.json"
	const userStore = useUserStore()

	// 状态管理
	const email = ref('') // 邮箱输入值
	const verifyCode = ref('') // 验证码输入值
	const isCounting = ref(false) // 是否处于倒计时中
	const countDown = ref(60) // 倒计时秒数
	let countTimer = null // 倒计时定时器

	// 邮箱格式简单校验（基础正则，可根据需求优化）
	const isEmailValid = computed(() => {
		const reg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
		return reg.test(email.value)
	})

	// 发送验证码逻辑
	const sendVerifyCode = () => {
		// 1. 触发倒计时
		isCounting.value = true
		countTimer = setInterval(() => {
			countDown.value--
			// 倒计时结束重置
			if (countDown.value <= 0) {
				clearInterval(countTimer)
				isCounting.value = false
				countDown.value = 60
			}
		}, 1000)

		// 2. 实际项目中此处需调用后端发送验证码接口
		uni.request({
			url: `${config.url}/code`,
			method: 'GET',
			data:{
				email:email.value
			},
			success: (res) => {
				console.log(res.data);
			},
			fail: (err) => {
				console.log("请求失败:" + err);
				uni.showToast({
					title: "请求失败",
					icon: "error"
				})
			}
		})
		console.log('向邮箱', email.value, '发送验证码')
		// 示例：uni.showToast({ title: '验证码已发送', icon: 'none' })
	}

	// 登录逻辑
	const handleLogin = () => {
		// 实际项目中此处需调用后端登录接口
		console.log('登录请求：', {
			email: email.value,
			verifyCode: verifyCode.value
		})
		uni.request({
			url: `http://127.0.0.1:8089/login`,
			method: 'POST',
			data: {
				email: email.value,
				code: verifyCode.value
			},
			success: (res) => {
				console.log(res);
				console.log(res.data.data);
				userStore.setUserInfo(res.data.data)
				console.log(userStore.userInfo);
				uni.switchTab({
					url: '/pages/index/index'
				})
				uni.showToast({
					title: "登录成功",
					icon: 'success'
				})
			},
			fail: (err) => {
				console.log("请求失败:" + err);
				uni.showToast({
					title: "请求失败",
					icon: "error"
				})
			}
		})
		// 示例：uni.showToast({ title: '登录中...', icon: 'loading' })
	}

	// 页面卸载时清除定时器（防止内存泄漏）
	onUnmounted(() => {
		if (countTimer) clearInterval(countTimer)
	})
</script>

<style scoped>
	.login-form {
		padding: 30rpx 20rpx;
		display: flex;
		flex-direction: column;
		gap: 25rpx;
	}

	.form-item {
		display: flex;
		align-items: center;
		gap: 15rpx;
	}

	.input {
		flex: 1;
		height: 80rpx;
		padding: 0 20rpx;
		border: 1px solid #e5e5e5;
		border-radius: 10rpx;
		font-size: 28rpx;
		color: #fff;
	}

	.placeholder-style {
		color: #999;
		font-size: 26rpx;
	}

	.verify-btn {
		min-width: 200rpx;
		height: 80rpx;
		line-height: 80rpx;
		padding: 0;
		font-size: 26rpx;
		border-radius: 10rpx;
		background-color: #2c95ff;
		color: #fff;
	}

	.verify-btn:disabled {
		background-color: #c9e2ff;
		color: #fff;
	}
</style>