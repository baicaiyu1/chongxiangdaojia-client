<template>
	<view style="width: 100vw;height: 100vh;position: relative;">
		<!-- 上半部分背景图 -->
		<view class="" style="width: 100%;height: 35%;">
			<image style="width: 100%;height: 100%;" src="/static/images/bg/2.jpg" mode=""></image>
		</view>
		<!-- 下方主功能区 -->
		<view class="main-util-wrapped" style="width: 100%;height: 65%;background-color: #F5F5F5;position: relative;">
			<!-- 功能按钮 外壳-->
			<view class="util-wrapped">
				<view class="util-item" @click="test">
					<!-- 图标 -->
					<view class="util-icon">
						<image style="width: 60rpx;height: 60rpx;" src="/static/images/icon/ai.png" mode=""></image>
					</view>
					<!-- 文字 -->
					<view class="util-text">
						<text style="font-size: 26rpx;font-weight: 700;">AI宠物识别</text><br />
						<text style="font-size: 20rpx;font-weight: 500;color: #7a7a7a;">AI</text><br />
						<text style="font-size: 20rpx;font-weight: 500;color: #7a7a7a;">智能识别</text>
					</view>
				</view>
				<!-- ai识别宠物种类 -->
				<view class="util-item" @click="goPhoto">
					<!-- 图标 -->
					<view class="util-icon">
						<image style="width: 60rpx;height: 60rpx;" src="/static/images/icon/ai.png" mode=""></image>
					</view>
					<!-- 文字 -->
					<view class="util-text">
						<text style="font-size: 26rpx;font-weight: 700;">AI宠物识别</text><br />
						<text style="font-size: 20rpx;font-weight: 500;color: #7a7a7a;">AI</text><br />
						<text style="font-size: 20rpx;font-weight: 500;color: #7a7a7a;">智能识别</text>
					</view>
				</view>
				<view class="util-item">
					<!-- 图标 -->
					<view class="util-icon">
						<image style="width: 60rpx;height: 60rpx;" src="/static/images/icon/ai.png" mode=""></image>
					</view>
					<!-- 文字 -->
					<view class="util-text">
						<text style="font-size: 26rpx;font-weight: 700;">AI宠物识别</text><br />
						<text style="font-size: 20rpx;font-weight: 500;color: #7a7a7a;">AI</text><br />
						<text style="font-size: 20rpx;font-weight: 500;color: #7a7a7a;">智能识别</text>
					</view>
				</view>
			</view>
		</view>
		<!-- 悬浮选择宠物品类 -->
		<view class="" style="
		position: absolute;
		width: 90%;
		height: 250rpx;
		background-color: #fff;
		top: 30%;
		left: 50%;
		transform: translate(-50%);
		border-radius: 12rpx;
		box-shadow: 5rpx 5rpx 15rpx rgba(0,0,0,0.3);
		display: flex;
		">
			<!-- 狗 -->
			<view class="" style="
			width: 49.5%;
			height: 100%;
			border-right: 1px solid #f5f5f5;" @click="goPlaceAnOrder('狗')">
				<view class="" style="width: 100%;height: 70%;text-align: center;">
					<image style="width: 50%;height: 80%;margin-top: 6%;" src="/static/images/fenlei/bianmu.png" mode="">
					</image>
				</view>
				<view class="" style="text-align: center;font-size: 40rpx;font-weight: 700;">
					<text>狗子</text>
				</view>
			</view>
			<!-- 猫 -->
			<view class="" style="
			width: 49.5%;
			height: 100%;" @click="goPlaceAnOrder('猫')">
				<view class="" style="width: 100%;height: 70%;text-align: center;">
					<image style="width: 50%;height: 80%;margin-top: 6%;" src="/static/images/fenlei/jumao.png" mode="">
					</image>
				</view>
				<view class="" style="text-align: center;">
					<text style="font-size: 40rpx;font-weight: 700;">猫猫</text>
					<text style="font-size: 20rpx;">预定</text>
				</view>
			</view>
		</view>
		<Loading v-if="isLoading"></Loading>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue'
	import {useUserStore} from '@/store/user.js'
	import config from "/static/config/config.json"
	const userStore = useUserStore()
	// 跳转下单页面
	const goPlaceAnOrder = (petType) => {
		uni.navigateTo({
			url: `/pages/index/placeAnOrder/placeAnOrder?petType=${petType}`
		})
	}
	// 控制识别中图标显示
	const isLoading = ref(false)
	// ai识别宠物,调用原生相机拍照
	const goPhoto = () => {
		// 调用相机
		uni.chooseImage({
			count: 1, // 最多选择一张照片
			sourceType: ['camera'], // 来源:仅拍照(不选相册)
			sizeType: ['original'], // 选择原始图
			success: (photoRes) => { // 拍摄成功
				isLoading.value = true // 显示动画
				// 上传图片
				uni.uploadFile({
					url: `${config.url}/upload/uploadDog?userId=${userStore.userInfo.id}`,
					filePath: photoRes.tempFilePaths[0], // 临时照片位置
					name: 'file',
					success: (res) => {
						const result = JSON.parse(res.data)
						console.log(result);
						isLoading.value = false
						if(result.data.code === 1){
							uni.showToast({
								title:"AI识别成功,请到我的页面查看结果",
								icon:'success'
							})
						}
					},
					// 上传失败关闭动画
					fail: (err) => {
						isLoading.value = false
						uni.showToast({
							title: '上传失败:' + err.message,
							icon: 'none'
						})
						console.log(err);
					}
				})
			},
			fail: (err) => {
				uni.showToast({
					title: '拍照失败',
					icon: 'none'
				})
			}
		})
	}
	const test = () => {
		console.log(`${config.url}/upload/uploadDog?userId=${userStore.userInfo.id}`);
	}
</script>

<style>
	.util-wrapped {
		width: 100%;
		height: 250rpx;
		position: absolute;
		top: 300rpx;
		display: flex;
		justify-content: space-around;
	}

	.util-item {
		width: 30%;
		height: 100%;
		border-radius: 12rpx;
		background-color: white;
		display: flex;
		justify-content: center;
		align-items: center;
		text-align: center;
		flex-direction: column;
	}

	/* 加载动画容器：居中显示 */
	.loading-container {
		margin-top: 40rpx;
		text-align: center;
	}
</style>