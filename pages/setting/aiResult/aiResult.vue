<template>
	<scroll-view class="ai-result-wrapped" scroll-y="true" @scrolltolower="fenyeQuery">
		<view class="item-wrapped" v-for="item in aiResultList" :key="item.id">
			<view class="item-body-wrapped">
				<view class="item-image-wrapped">
					<image class="item-image" :src="item.imageUrl" mode=""></image>
				</view>
				<view class="item-title-wrapped">
					<view class="item-title">
						{{item.breedTitle}}
					</view>
					<view class="item-time">
						{{item.createTime}}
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
	// 分页查询参数
	const fenyeQueryParam = ref({
		userId: userStore.userInfo.id,
		page: 1,
		size: 7,
		onEnd: false
	})
	// 滚动底部发送请求
	const fenyeQuery = () => {
		getList()
	}
	// 分页请求
	const getList = async () => {
		if (fenyeQueryParam.value.onEnd) {
			uni.showToast({
				title: "我也是有底线的",
				icon: "error"
			})
			return
		}
		const res = await uni.request({
			url: `${config.url}/aiDogInfo/list?userId=${fenyeQueryParam.value.userId}&page=${fenyeQueryParam.value.page}&size=${fenyeQueryParam.value.size}`,
			method: 'GET',
		})
		// console.log(res);
		if (res.statusCode === 200) {
			const result = res.data.data.list
			const total = res.data.data.total
			if (total === aiResultList.value.length) {
				fenyeQueryParam.value.onEnd = true
			}
			result.forEach(item => {
				aiResultList.value.push(item)
			})
			fenyeQueryParam.value.page++
		} else {
			uni.showToast({
				title: "请求失败",
				icon: "error"
			})
		}
		console.log("触底");
	}
	// 删除单个数据
	const delItem = (item) => {
		uni.request({
			url:`${config.url}/aiDogInfo/delete/${item.id}`,
			method:'DELETE',
			success: (res) => {
				const isDelete = res.data.data
				if(isDelete === 1){
					// 获取数组索引
					let num = aiResultList.value.findIndex(e => e.id === item.id)
					// 删除该元素
					aiResultList.value.splice(num, 1)
					uni.showToast({
						title:"删除成功!",
						icon:'success'
					})
				}else{
					uni.showToast({
						title:"删除失败",
						icon:'error'
					})
				}
			},
			fail: (err) => {
				console.log("请求失败:" + err);
				uni.showToast({
					title: "请求失败",
					icon: "error"
				})
			}
		})
		
	}
	onShow(() => {
		getList()
	})
</script>

<style>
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
		width: 50%;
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