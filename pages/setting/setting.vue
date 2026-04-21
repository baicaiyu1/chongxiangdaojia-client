<template>
	<view class="setting-util-wrapped">
		<view class="setting-userinfo-wrapped">
			<view class="userinfo-wrapped" @click="goUserInfo">
				<view class="image-wrapped">
					<image :src="userInfo.userImg" mode=""></image>
				</view>
				<view class="username-wrapped">
					<view>{{userInfo.userName}}</view>
					<view class="" style="font-size: 24rpx;color: #959595;margin-top: 40rpx;">
						邮箱:{{userInfo.email}}
					</view>
				</view>
				<view class="usersetting-wrapped">
					<view class="">
						>
					</view>
				</view>
			</view>
		</view>
		
		<view class="setting-utilInfo-wrapped">
			<view class="setting-utilInfo">
				<view class="setting-util-item1 setting-util-item" @click="goAIResult">
					<view class="" style="width: 15%;height: 100%;display: flex;justify-content: center;align-items: center">
						<image style="width: 35%;height: 40%;" src="/static/images/icon/aislogo.png" mode=""></image>
					</view>
					<view class="" style="width: 70%;height: 100%;line-height: 100rpx;color: #4a4a4a;">
						宠物识别
					</view>
					<view class="" style="width: 10%;height: 100%;line-height: 100rpx;color: #959595;">
						>
					</view>
				</view>
				<view class="setting-util-item2 setting-util-item">
					<!-- 添加宠物 -->
					<view class="" @click="goAddPet" style="width: 150rpx;height: 150rpx;position: absolute;top:30rpx;left: 40rpx;">
						<view class="" style="width: 100rpx;height: 100rpx;border: 1rpx solid black;border-radius: 50%;">
							<view class="" style="width: 100%;height: 100%;line-height: 80rpx;text-align: center;font-size: 130rpx;font-weight: 100;color: #959595;">
								+
							</view>
						</view>
						<view class="" style="color: #4a4a4a;">
							添加宠物
						</view>
					</view>
					<!-- 查看宠物 -->
					<view class="" @click="goMyPet" style="width: 150rpx;height: 150rpx;position: absolute;top:30rpx;left: 170rpx;">
						<view class="" style="width: 100rpx;height: 100rpx;border: 1rpx solid black;border-radius: 50%;display: flex;justify-content: center;align-items: center;">
							<image src="/static/images/tabar/zangao.png" mode="" style="width: 70%;height: 70%;"></image>
						</view>
						<view class="" style="color: #4a4a4a;">
							我的宠物
						</view>
					</view>
				</view>
				<view class="setting-util-item3 setting-util-item" @click="goUserSetting">
					<view class="" style="width: 15%;height: 100%;display: flex;justify-content: center;align-items: center">
						<image style="width: 35%;height: 40%;" src="/static/images/icon/shezhi.png" mode=""></image>
					</view>
					<view class="" style="width: 70%;height: 100%;line-height: 100rpx;color: #4a4a4a;">
						设置
					</view>
					<view class="" style="width: 10%;height: 100%;line-height: 100rpx;color: #959595;">
						>
					</view>
				</view>
			</view>
		</view>
		
	</view>
	


</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {onLoad,onShow} from '@dcloudio/uni-app'
	
	import {useUserStore} from '@/store/user'
	const userStore = useUserStore()
	
	const userInfo = ref({
		userImg: "",
		userName: "",
		email: ''
	})
	// 前往修改个人资料
	const goUserInfo = () => {
		uni.navigateTo({
			url:"/pages/setting/login/login"
		})
	}
	// 前往ai识别结果页面
	const goAIResult = () => {
		uni.navigateTo({
			url:"/pages/setting/aiResult/aiResult"
		})
	}
	// 前往添加宠物
	const goAddPet = () => {
		uni.navigateTo({
			url:"/pages/setting/addPet/addPet"
		})
	}
	// 前往我的宠物
	const goMyPet = () => {
		uni.navigateTo({
			url:"/pages/setting/myPet/myPet"
		})
	}
	const goUserSetting = () => {
		uni.navigateTo({
			url:"/pages/setting/userSetting/userSetting"
		})
	}
	// 页面数据挂载
	onShow(()=>{
		userInfo.value.userImg = userStore.userInfo.headImg || "/static/logo.png"
		userInfo.value.userName = userStore.userInfo.username || "未登录"
		userInfo.value.email = userStore.userInfo.email || ''
	})
</script>

<style>
	.setting-util-wrapped {
		width: 100%;
		height: 100vh;
		background-color: #F5F5F5;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.setting-userinfo-wrapped {
		width: 100%;
		height: 28%;
		/* background-image: url("/static/images/bg/3.jpg"); */
		background: linear-gradient(to bottom, #afdaff, #FFFFFF);
		/* border-radius: 0 0 6% 6%; */
		/* position: absolute; */
		display: flex;
		align-items: center;

	}

	.userinfo-wrapped {
		width: 100%;
		height: 60%;
		/* position: relative; */
		top: 26%;
		border-radius: 0 0 6% 6%;
		display: flex;
	}

	.image-wrapped {
		width: 25%;
		height: 75%;
		display: flex;
		justify-content: space-around;
		align-items: flex-end;
	}

	.image-wrapped image {
		width: 60%;
		height: 60%;
		border-radius: 8%;
		border: 1px solid #464646;
	}

	.username-wrapped {
		width: 45%;
		height: 100%;
		display: flex;
		justify-content: center;
		align-items: flex-start;
		flex-direction: column
	}

	.username-wrapped view {
		font-size: 34rpx;
		font-weight: 500;
		color: #464646;
	}

	.usersetting-wrapped {
		width: 30%;
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: flex-end;

	}

	.usersetting-wrapped view {
		text-align: center;
		color: #959595;
		font-size: 45rpx;
		line-height: 45rpx;
		width: 70%;
		height: 25%;
	}
	.setting-utilInfo-wrapped{
		width: 100%;
		height: 70%;
		
	}
	.setting-utilInfo{
		width: 100%;
		height: 60%;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}
	.setting-util-item1{
		width: 100%;
		height: 15%;
		display: flex;
		justify-content: space-between;
	}
	.setting-util-item2{
		width: 100%;
		height: 60%;
		position: relative;
		
	}
	.setting-util-item3{
		width: 100%;
		height: 15%;
		display: flex;
		justify-content: space-between;
	}
	.setting-util-item{
		background-color: #FFFFFF;
	}
</style>