<template>
	<scroll-view class="ai-result-wrapped" scroll-y="true">
		<view class="item-wrapped" v-for="item in aiResultList" :key="item.id">
			<view class="item-body-wrapped">
				<view class="item-image-wrapped">
					<image class="item-image" :src="item.imageUrl" mode=""></image>
				</view>
				<view class="item-title-wrapped">
					<view class="item-title">
						{{item.username}}
					</view>
					<view class="item-time">
						{{item.type}}
					</view>
				</view>
			</view>
			<view class="item-util-wrapped">
				<button type="warn" size="mini" class="item-util-del" @click="delItem(item)">
					删除
				</button>
			</view>
		</view>
	</scroll-view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		onShow
	} from "@dcloudio/uni-app"
	import {
		useUserStore
	} from "@/store/user.js"
	import config from "/static/config/config.json"
	const userStore = useUserStore()

	// ai识别结果列表
	const aiResultList = ref([])

	// 请求宠物信息
	const getList = async () => {
		uni.request({
			url:`${config.url}/petinfo`,
			method:'GET',
			data:{
				userId:userStore.userInfo.id
			},
			success: (res) => {
				if(res.data.code === 1){
					aiResultList.value = res.data.data
				}
			},
			fail: (error) => {
				uni.showToast({
					title:"请求失败",
					icon:"error"
				})
			}
		})
	}
	// 删除单个数据
	const delItem = (item) => {
		uni.request({
			url:`${config.url}/petinfo/${item.id}`,
			method:'DELETE',
			success: (res) => {
				console.log(res);
				if(res.data.code === 1){
					getList()
					uni.showToast({
						title:"删除成功",
						icon:'success'
					})
				}else{
					uni.showToast({
						title:"删除失败",
						icon:'error'
					})
				}
			},
			fail: (error) => {
				uni.showToast({
					title:"删除失败",
					icon:'error'
				})
			}
		})

	}
	onShow(() => {
		getList()
	})
</script>

<style scoped>
	.ai-result-wrapped {
		width: 100%;
		height: 100vh;
		background-color: #F5F5F5;
	}

	.item-wrapped {
		width: 100%;
		height: 350rpx;
		margin: 0 0 20rpx 0;
		background-color: white;
	}

	.item-body-wrapped {
		width: 100%;
		height: 70%;
		display: flex;
		border-bottom: 0.5rpx solid #d7d7d7;
	}

	.item-image-wrapped {
		width: 35%;
		height: 100%;
		/* background-color: #ff557f; */
		display: flex;
		align-items: center;
		justify-content: center;

	}

	.item-image {
		width: 80%;
		height: 80%;
		/* background-color: aquamarine; */
		border-radius: 12rpx;
	}

	.item-title-wrapped {
		width: 65%;
		height: 100%;
		/* background-color: #5555ff; */
		position: relative;
	}

	.item-title {
		width: 100%;
		height: 20%;
		position: absolute;
		top: 10%;
		font-size: 28rpx;
	}

	.item-time {
		width: 20%;
		height: 10%;
		position: absolute;
		bottom: 20rpx;
		right: 0;
		font-size: 25rpx;
		color: #aaaaaa;
	}

	.item-util-wrapped {
		width: 100%;
		height: 30%;
		/* background-color:#55aa7f; */
		display: flex;
		align-items: center;
		justify-content: flex-end;
	}

	.item-util-del {
		width: 130rpx;
		margin: 0 30rpx 0 0;
		padding: 0;

	}
</style>