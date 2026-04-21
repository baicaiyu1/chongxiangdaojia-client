<template>
	<view class="">
		<uni-segmented-control :current="current" :values="items" @clickItem="onClickItem" styleType="text"
			activeColor="#0055ff"></uni-segmented-control>
		<view class="content" style="height: 95%;">
			<view v-show="current === 0" style="width: 97%;height: 90%;padding: 0 10rpx 0 10rpx;">
				<view v-for="item in orderList" class="" style="margin-top:10rpx;border:1rpx dashed #959595;width: 97%;height: 300rpx;background-color: #fff;margin-bottom: 30rpx;position: relative;">
					<view class="item">
						项目:{{item.packageField}}
					</view>
					<view class="item">
						宠物:{{item.petName}}
					</view>
					<view class="item">
						项目日期:{{item.startDate}} - {{item.endDate}}
					</view>
					<view class="item">
						下单日期:{{item.date}}
					</view>
					<view class="item">
						种类:{{item.petType}}
					</view>
					<view class="" style="position: absolute;width: 200rpx;height: 50rpx;border: 1rpx solid #959595;bottom: 13rpx;left: 500rpx;border-radius: 27rpx;text-align: center;">
						状态:未接单
					</view>
				</view>
			</view>
			<view v-show="current === 1" style="width: 97%;height: 100%;padding: 0 10rpx 0 10rpx;">
				<view v-for="item in orderList" class="" style="margin-top:10rpx;border:1rpx dashed #959595;width: 97%;height: 300rpx;background-color: #fff;margin-bottom: 30rpx;position: relative;">
					<view class="item">
						项目:{{item.packageField}}
					</view>
					<view class="item">
						宠物:{{item.petName}}
					</view>
					<view class="item">
						项目日期:{{item.startDate}} - {{item.endDate}}
					</view>
					<view class="item">
						下单日期:{{item.date}}
					</view>
					<view class="item">
						种类:{{item.petType}}
					</view>
					<view class="" style="position: absolute;width: 200rpx;height: 50rpx;border: 1rpx solid #959595;bottom: 13rpx;left: 500rpx;border-radius: 27rpx;text-align: center;">
						状态:服务中
					</view>
				</view>
			</view>
			<view v-show="current === 2 " style="width: 97%;height: 100%;padding: 0 10rpx 0 10rpx;">
				<view v-for="item in orderList" class="" style="margin-top:10rpx;border:1rpx dashed #959595;width: 97%;height: 300rpx;background-color: #fff;margin-bottom: 30rpx;position: relative;">
					<view class="item">
						项目:{{item.packageField}}
					</view>
					<view class="item">
						宠物:{{item.petName}}
					</view>
					<view class="item">
						项目日期:{{item.startDate}} - {{item.endDate}}
					</view>
					<view class="item">
						下单日期:{{item.date}}
					</view>
					<view class="item">
						种类:{{item.petType}}
					</view>
					<view class="" style="position: absolute;width: 200rpx;height: 50rpx;border: 1rpx solid #959595;bottom: 13rpx;left: 500rpx;border-radius: 27rpx;text-align: center;">
						状态:已完成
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
	import {onShow} from '@dcloudio/uni-app'
	import {useUserStore} from '@/store/user.js'
	import config from "/static/config/config.json"
	const userStore = useUserStore()
	const orderList = ref([])
	const items = ref(['未接单', '服务中', '已完成'])
	const current = ref(0)
	const onClickItem = (e) => {
		unaccepted(e)
		if (current.value != e.currentIndex) {
			current.value = e.currentIndex;
		}
	}
	
	// 查询订单,未接单
	const unaccepted = (e) => {
		uni.request({
			url:`${config.url}/order`,
			method:'GET',
			data:{
				id:userStore.userInfo.id,
				progressField:e.currentIndex + 1
			},
			success: (res) => {
				const data = res.data.data.data
				
				orderList.value = data
				console.log(orderList.value);
			},
			fail: (error) => {
				uni.showToast({
					title:"请求失败",
					icon:"error"
				})
			}
		})
	}
	onShow(()=>{
		
	})
	
</script>

<style>
	.content{
		width: 100%;
		height: 95vh;
		background-color: #F5F5F5;
	}
	.item {
		border-bottom: 1rpx solid #959595; 
	}
</style>