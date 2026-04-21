<template>
	<view class="address-wra">
		<view class="address-body">
			<view class="address-item-wra" v-for="item in adresList" :key="item.id">
				<view class="address-item-body" style="display: flex;">
					<view class="" style="width: 80%;height: 100%;">
						<view class="address-item-userInfo">
							<view class="address-item-name">
								{{item.name || "未知姓名"}}
							</view>
							,
							<view class="address-item-phone">
								{{item.phone || "未知电话"}}
							</view>
						</view>
						<view class="address-item-address">
							{{item.adres || "未知地址"}}
						</view>

					</view>
					<view class=""
						style="width: 20%;height: 100%;display: flex;justify-content: center;align-items: center;">
						<button @click="backPlaceAnOrder(item)" type="default" size="mini"
							style="background-color: #fff;border:1rpx solid #b6b6b6;position: absolute;right: 20rpx;">使用</button>
					</view>
				</view>
				<view class="address-item-util">
					<button type="default" size="mini" @click="deleteById(item.id)"
						style="background-color: #fff;border: 1rpx solid black;position: absolute;right: 20rpx;">删除</button>
				</view>
			</view>
		</view>

	</view>
	<button type="default" size="default" @click="openAddAdres">添加地址</button>
	<uni-popup ref="adresPopup" type="bottom" border-radius="10px 10px 0 0">
		<view class="" style="width: 600rpx;height: 800rpx;background-color: #fff;padding: 10rpx;">
			<!-- 头部文字 -->
			<view class="" style="width: 100%;height: 15%;font-size:34rpx;text-align: center;">
				添加地址
			</view>
			<view class="" style="width: 100%;height: 70%;">
				<uni-forms :modelValue="adresFormData" label-align="center" label-position="left">
					<uni-forms-item label="姓名" name="name" style="border-top: 1rpx solid #b6b6b6;">
						<input type="text" v-model="adresFormData.name" placeholder="请输入姓名" />
					</uni-forms-item>
					<uni-forms-item name="phone" label="手机号 " style="border-top: 1rpx solid #b6b6b6;">
						<input type="text" v-model="adresFormData.phone" placeholder="请输入手机号" />
					</uni-forms-item>
					<uni-forms-item label="地区" style="border-top: 1rpx solid #b6b6b6;">
						<uni-data-picker placeholder="请选择地址" popup-title="请选择所在地区" :localdata="dataTree"
							v-model="adresFormData.area">
						</uni-data-picker>
					</uni-forms-item>
					<uni-forms-item label="详细地址" name="adres"
						style="border-top: 1rpx solid #b6b6b6;border-bottom: 1rpx solid #b6b6b6;">
						<input type="text" v-model="adresFormData.adres" placeholder="请输入具体地址" />
					</uni-forms-item>
				</uni-forms>

			</view>
			<view class=""
				style="width: 100%;height: 15%;display: flex;align-items: center;border-top: 1rpx solid #b6b6b6;">
				<button @click="submitForm" type="primary" size="default" style="width: 100%;">保存</button>
			</view>
		</view>
	</uni-popup>
</template>

<script setup>
	import {
		ref,
		onMounted,
		getCurrentInstance
	} from 'vue';
	import config from "/static/config/config.json"
	import {
		onShow
	} from "@dcloudio/uni-app"
	import {
		useUserStore
	} from '@/store/user'


	const userStore = useUserStore()

	// 用户地址列表
	const adresList = ref([])

	// 发送请求,请求用户地址列表
	const getAdresList = async () => {
		try {
			const res = await uni.request({
				url: `${config.url}/userAdress`,
				method: 'GET',
				data: {
					userId: userStore.userInfo.id
				}
			})
			if (res.data.code === 1) {
				adresList.value = res.data.data
			} else {
				uni.showToast({
					title: "请求失败",
					icon: "error"
				})
			}
		} catch (error) {
			//TODO handle the exception
			uni.showToast({
				title: "请求失败",
				icon: "error"
			})
		}
	}

	// 控制添加地址弹出层
	const adresPopup = ref(null)
	// 打开弹出层函数
	const openAddAdres = () => {
		adresFormData.value = {
			name: '',
			phone: '',
			area: '',
			adres: ''
		}
		adresPopup.value.open("center")
	}

	// 添加地址表单
	const adresFormData = ref({
		name: '',
		phone: '',
		area: '',
		adres: ''
	})
	// 地区信息
	const dataTree = ref([{
			text: "辽宁省",
			value: "辽宁省",
			children: [{
					text: "沈阳市",
					value: "沈阳市",
					children: [{
						text: "和平区",
						value: "和平区"
					}, {
						text: "沈北新区",
						value: "沈北新区"
					}, ]
				},
				{
					text: "大连市",
					value: "大连市",
					children: [{
						text: "沙河口区",
						value: "沙河口区"
					}, {
						text: "中山区",
						value: "中山区"
					}, {
						text: "甘井子区",
						value: "甘井子区"
					}, ]
				}
			]
		},
		{
			text: "北京市",
			value: "北京市",
			children: [{
					text: "朝阳区",
					value: "朝阳区"
				},
				{
					text: "东城区",
					value: "东城区"
				}
			]
		}
	])
	// 保存按钮
	const submitForm = () => {
		uni.request({
			url: `${config.url}/userAdress`,
			method: 'POST',
			data: {
				userId: userStore.userInfo.id,
				adres: adresFormData.value.area + adresFormData.value.adres,
				name: adresFormData.value.name,
				phone: adresFormData.value.phone
			},
			success: (res) => {
				console.log(res);
				if (res.data.code === 1) {
					uni.showToast({
						title: "添加成功",
						icon: "success"
					})
					adresPopup.value.close()
					getAdresList()
				} else {
					uni.showToast({
						title: "添加失败",
						icon: "error"
					})
				}
			},
			fail: (err) => {
				uni.showToast({
					title: "请求失败",
					icon: "error"
				})
			}
		})
	}

	// 根据id删除数据
	const deleteById = (id) => {
		uni.request({
			url: `${config.url}/userAdress/${id}`,
			method: 'DELETE',
			success: (res) => {
				if (res.data.code === 1) {
					uni.showToast({
						title: "删除成功",
						icon: "success"
					})
					getAdresList()
				} else {
					uni.showToast({
						title: "删除失败",
						icon: "error"
					})
				}
			},
			fail: (error) => {
				uni.showToast({
					title: "请求失败",
					icon: "error"
				})
			}
		})
	}

	// 返回下单页面
	const backPlaceAnOrder = (item) => {
		userStore.setAdresInfo(item)
		uni.navigateBack({
			delta: 1
		});
	}

	onShow(() => {
		getAdresList()
	})
</script>

<style>
	.address-wra {
		width: 100%;
		height: 100vh;
		background-color: #F5F5F5;
	}

	.address-body {
		border-top: 1rpx solid #b6b6b6;
		width: 100%;
		height: 100%;
	}

	.address-item-wra {
		width: 100%;
		height: 300rpx;
		background-color: #fff;
		margin-bottom: 30rpx;
	}

	.address-item-body {
		width: 100%;
		height: 70%;
		padding: 20rpx 10rpx 0 10rpx;
	}

	.address-item-util {
		width: 100%;
		height: 24%;
		border-top: 1rpx solid #b6b6b6;
		display: flex;
		align-items: center;
		position: relative;
	}

	.address-item-userInfo {
		width: 100%;
		height: 40%;
		display: flex;
		line-height: 80rpx;

	}

	.address-item-address {}
</style>