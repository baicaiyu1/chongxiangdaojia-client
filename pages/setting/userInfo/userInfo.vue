<template>
	<view>
		<button type="primary" @click="goLogin">登录注册</button>
	</view>
</template>

<script setup>
	// 登陆注册
	const goLogin = () => {
		uni.redirectTo({
			url:"/pages/setting/login/login"
		})
	}
</script>

<style>
	       
</style>
