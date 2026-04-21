<template>
	<view class="user-set-wra">
		<view class="user-set-logo-wra">
			<view class="user-set-logo-box">
				<image class="user-set-logo-img" src="/static/images/tabar/边牧.png" mode=""></image>
				<view class="user-set-logo-text">
					宠享到家
				</view>
				<view class="" style="font-size: 20rpx;">
					version 1.0.0
				</view>
			</view>
		</view>
		<view class="user-set-body-wra">
			<scroll-view scroll-y="true" class="user-set-body-util" style="" >
				<view class="item" @click="goAddres">
					地址管理
				</view>
			</scroll-view>
			
		</view>
		<button type="primary" size="default" @click="rLogin">退出登录</button>
	</view>
</template>

<script setup>
	import {useUserStore} from '@/store/user'
	const userStore = useUserStore()
	const rLogin = () => {
		uni.setStorageSync("userInfo",{})
		userStore.userInfo = {}
		console.log(userStore.userInfo);
		console.log(uni.getStorageInfoSync("userInfo"));
		uni.switchTab({
			url:"/pages/setting/setting"
		})
		uni.showToast({
			title:"退出成功",
			icon:"success"
		})
	}
	const goAddres = () => {
		uni.navigateTo({
			url:"/pages/setting/userSetting/addres/addres"
		})
	}
</script>

<style>
	.user-set-wra{
		width: 100%;
		height: 87.3vh;
	}
	.user-set-logo-wra{
		width: 100%;
		height: 20%;
		/* background-color: aqua; */
		display: flex;
		justify-content: center;
		align-items: flex-end;
	}
	.user-set-logo-box{
		width: 50%;
		height: 70%;
		/* background-color: #ddd; */
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-direction: column;
	}
	.user-set-logo-img{
		width: 40%;
		height: 100%;
	}
	.user-set-logo-text{
		font-size: 40rpx;
		text-align: center;
		font-weight: 700;
	}
	.user-set-body-wra{
		width: 100%;
		height: 80%;
		/* background-color: bisque; */
		display: flex;
		justify-content: center;
		padding: 50rpx 0 0 0;
	}
	.user-set-body-util{
		width: 80%;
		height: 80%;
		/* background-color: aquamarine; */
		border-top: 1rpx solid #b6b6b6;
		border-bottom: 1rpx solid #b6b6b6;
		scrollbar-width:none;
		-ms-overflow-style: none;
	}
	.item{
		width: 100%;
		height: 80rpx;
		border-bottom:1rpx solid #b6b6b6;
		margin-bottom: 20rpx;
		font-size: 30rpx;
		line-height: 80rpx;
		padding: 0 0 0 30rpx;
	}
	scroll-view::-webkit-scrollbar{
		width: 0;
		height: 0;
		display: none;
	}
</style>
