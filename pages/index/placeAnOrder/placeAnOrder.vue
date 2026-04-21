<template>
	<view class="placeAnOrder-wpa">
		<!-- 地址选择框 -->
		<view class="" style="width: 100%;height: 7%;background-color: #fff;display: flex;margin-bottom: 30rpx;">
			<!-- 左侧图标 -->
			<view class="" style="width: 15%;height: 100%;display: flex;justify-content: center;align-items: center;">
				<image style="width: 35%;height: 35%;" src="/static/images/icon/dingwei.png" mode=""></image>
			</view>
			<!-- 中间地址信息 -->
			<view class="" @click="goAdres"
				style="width: 75%;height: 100%;font-size: 25rpx;color: #515151;padding: 15rpx 5rpx 0 0;">
				{{ adresStr }}
			</view>
			<view class=""
				style="width: 10%;height: 100%;line-height: 100rpx;display: flex;justify-content: center;align-items: center;">
				<image style="width: 40%;height: 20%;" src="/static/images/icon/youjiantou.png" mode=""></image>
			</view>
		</view>
		<!-- 表单 -->
		<view class="" style="width: 97%;height: 93%;padding: 0 10rpx 0 10rpx;background-color: #fff;">
			<view class=""
				style="width: 100%;height: 10%;display: flex;justify-content: space-around;align-items: center;">
				<button :class="addPackageClass1" @click="addPackage1" style="height: 50%;">洗护</button>
				<button :class="addPackageClass2" @click="addPackage2" style="height: 50%;">遛弯</button>
				<button :class="addPackageClass3" @click="addPackage3" style="height: 50%;">喂养</button>
			</view>
			请选择
			<scroll-view scroll-y="true" class="addPet" style="width: 100%;height: 400rpx;border: 1rpx solid #515151;">
				<view class="" style="width: 100%;height: 100%;display:flex;flex-wrap: wrap;align-content: flex-start;">
					<view @click="addPet(item)" v-for="item in petInfo" class=""
						style="margin: 10rpx 0 0 20rpx;width: 100rpx;height: 150rpx;">
						<view class=""
							style="width: 100rpx;height: 100rpx;border: 1rpx solid #b6b6b6;border-radius: 50%;">
							<image style="width: 100%;height: 100%;border-radius: 50%;" :src="item.imageUrl" mode="">
							</image>
						</view>
						<view class="" style="text-align: center;font-size: 25rpx;color: #515151;">
							{{item.username}}
						</view>
					</view>

				</view>
			</scroll-view>
			已选择
			<scroll-view scroll-y="true" class="addPet" style="width: 100%;height: 400rpx;border: 1rpx solid #515151;">
				<view class="" style="width: 100%;height: 100%;display:flex;flex-wrap: wrap;align-content: flex-start;">
					<view @click="removePet(item)" v-for="item in addPetInfo" class=""
						style="margin: 10rpx 0 0 20rpx;width: 100rpx;height: 150rpx;">
						<view class=""
							style="width: 100rpx;height: 100rpx;border: 1rpx solid #b6b6b6;border-radius: 50%;">
							<image style="width: 100%;height: 100%;border-radius: 50%;" :src="item.imageUrl" mode="">
							</image>
						</view>
						<view class="" style="text-align: center;font-size: 25rpx;color: #515151;">
							{{item.username}}
						</view>
					</view>
				</view>
			</scroll-view>
			<uni-section :title="'日期选择日期'" type="line"></uni-section>
			<view class="example-body">
				<uni-datetime-picker @change="changeTime" v-model="datetimerange" type="datetimerange"
					rangeSeparator="至" />
			</view>
			<view class="" style="height: 100rpx;">
				备注: <input v-model="remarkFieldStr" type="text" placeholder="请输入备注"  style="height:60%;border: 1rpx solid #515151;"/>
			</view>
			<view class="" style="margin-top: 20rpx;">
				<button @click="submitOrder">提交订单</button>
			</view>
			
		</view>

	</view>
	<!-- 是否跳转添加宠物页面弹出层 -->
	<uni-popup ref="goPetPopup" type="bottom" border-radius="10px 10px 0 0" :mask-click="false">
		<view class="" style="width: 600rpx;height: 400rpx;background-color: #fff;">
			<view class="" style="width: 100%;height: 80%;">
				<view class=""
					style="width: 100%;height: 25%;text-align: center;font-size:34rpx;line-height: 80rpx;font-weight: 500;border: 1rpx solid #b6b6b6;">
					提示
				</view>
				<view class="" style="width: 93.5%;height: 75%;padding: 0 20rpx 0 20rpx;">
					你还未有{{petType}}类宠物,是否去添加
				</view>
			</view>
			<view class="" style="width: 100%;height: 20%;display: flex;">
				<button type="default" style="width: 50%;border-radius: 0;" @click="goIndex">取消</button>
				<button type="primary" style="width: 50%;border-radius: 0;" @click="goAddPet">跳转</button>
			</view>
		</view>
	</uni-popup>
</template>

<script setup>
	import {
		onLoad,
		onShow,
		onReady
	} from '@dcloudio/uni-app'
	import {
		ref
	} from 'vue';
	import {
		useUserStore
	} from '@/store/user.js'
	import config from "/static/config/config.json"
	const userStore = useUserStore()
	// 备注
	const remarkFieldStr = ref('')
	// 日期
	const datetimerange = ref([])
	const changeTime = () => {
		placeAnOrderForm.value.stratDate = datetimerange.value[0]
		placeAnOrderForm.value.endDate = datetimerange.value[1]
	}

	// 宠物类别
	const petType = ref('')
	// 宠物信息
	const petInfo = ref([])
	// 已选择的宠物
	const addPetInfo = ref([])
	// 选择宠物
	const addPet = (e) => {
		addPetInfo.value.push(e)
	}
	// 移除宠物
	const removePet = (e) => {
		const value = addPetInfo.value.indexOf(e.id)
		addPetInfo.value.splice(value)
	}
	// 控制是否跳转添加宠物页面弹出层
	const goPetPopup = ref(null)
	// 查看宠物信息接口
	const getPetInfo = () => {
		uni.request({
			url: `${config.url}/petinfo/type`,
			method: 'GET',
			data: {
				"userId": userStore.userInfo.id,
				"petType": petType.value
			},
			success: (res) => {
				if (res.data.data.length != 0) {
					petInfo.value = res.data.data
				} else {
					goPetPopup.value.open('center')
				}
			},
			fail: (error) => {
				uni.showToast({
					title: "请求失败",
					icon: 'error'
				})
			}
		})
	}
	// 返回主页
	const goIndex = () => {
		uni.switchTab({
			url: '/pages/index/index'
		})
	}
	// 前往添加宠物页面
	const goAddPet = () => {
		uni.navigateTo({
			url: '/pages/setting/addPet/addPet'
		})
	}

	// 宠物订单表单
	const placeAnOrderForm = ref({
		date: "", // 创建订单日期
		stratDate: "", // 服务开始日期
		endDate: "", // 服务结束日期
		userId: userStore.userInfo.id, // 用户id
		adresId: userStore.adresInfo.id, // 地址id
		petName: "八月", // 宠物姓名
		petType: petType.value, // 宠物类别
		packageField: [], // 套餐详情 洗护,遛狗,喂养
		progressField: 1, // 服务状态,1-未接单,2-进行中,3-已完成 
		remarkField: "", // 备注
		price: 0, // 价格
		shopId: 1 // 商家id
	})

	// 地址字符串拼接
	const adresStr = ref('')

	// 前往选择地址页面
	const goAdres = () => {
		// 清空地址信息
		userStore.setAdresInfo({})
		uni.navigateTo({
			url: '/pages/setting/userSetting/addres/addres',
		});
	}

	// 控制套餐选中样式
	const addPackageClass1 = ref('')
	const addPackageClass2 = ref('')
	const addPackageClass3 = ref('')

	const isAddPackage1 = ref(false)
	const isAddPackage2 = ref(false)
	const isAddPackage3 = ref(false)

	// 洗护
	const addPackage1 = () => {
		if (!isAddPackage1.value) {
			addPackageClass1.value = "addPackage"
			isAddPackage1.value = true
			placeAnOrderForm.value.packageField.push("洗护")
		} else {
			addPackageClass1.value = ''
			const value = placeAnOrderForm.value.packageField.indexOf("洗护")
			placeAnOrderForm.value.packageField.splice(value)
			isAddPackage1.value = false
		}
	}
	// 遛弯
	const addPackage2 = () => {
		if (!isAddPackage2.value) {
			addPackageClass2.value = "addPackage"
			isAddPackage2.value = true
			placeAnOrderForm.value.packageField.push("遛弯")
		} else {
			addPackageClass2.value = ''
			const value = placeAnOrderForm.value.packageField.indexOf("遛弯")
			placeAnOrderForm.value.packageField.splice(value)
			isAddPackage2.value = false
		}
	}
	// 喂养
	const addPackage3 = () => {
		if (!isAddPackage3.value) {
			addPackageClass3.value = "addPackage"
			isAddPackage3.value = true
			placeAnOrderForm.value.packageField.push("喂养")
		} else {
			addPackageClass3.value = ''
			const value = placeAnOrderForm.value.packageField.indexOf("喂养")
			placeAnOrderForm.value.packageField.splice(value)
			isAddPackage3.value = false
		}
	}

	// 提交订单
	const submitOrder = () => {
		let petNameList = []
		addPetInfo.value.forEach(item => {
			petNameList.push(item.username)
		})
		const petNameStr = petNameList.join(',')
		const packageFieldStr = placeAnOrderForm.value.packageField.join(',')
		const now = new Date();
		// 转成本地日期时间字符串，再替换/和为-和:
		const formatDate = now.toLocaleString('zh-CN', {
		  year: 'numeric',
		  month: '2-digit',
		  day: '2-digit',
		  hour: '2-digit',
		  minute: '2-digit',
		  second: '2-digit'
		}).replace(/\//g, '-').replace(/\s+/, ' ');
		const data = {
			id:0,
			date: formatDate, // 创建订单日期
			startDate: placeAnOrderForm.value.stratDate, // 服务开始日期
			endDate: placeAnOrderForm.value.endDate, // 服务结束日期
			userId: placeAnOrderForm.value.userId, // 用户id
			adresId: placeAnOrderForm.value.adresId, // 地址id
			petName: petNameStr, // 宠物姓名
			petType: petType.value, // 宠物类别
			packageField: packageFieldStr, // 套餐详情 洗护,遛狗,喂养
			progressField: 1, // 服务状态,1-未接单,2-进行中,3-已完成 
			remarkField: remarkFieldStr.value, // 备注
			price: 0, // 价格
			shopId: 1 // 商家id
		}
		uni.request({
			url:`${config.url}/order`,
			method:'POST',
			data:data,
			success: (res) => {
				console.log(res);
				if(res.data.data.code == 1){
					uni.showToast({
						title:"下单成功",
						icon:'success',
					})
					uni.switchTab({
						url:'/pages/index/index'
					})
				}
			},
			fail: (err) => {
				uni.showToast({
					title:"请求失败",
					icon:'error'
				})
			}
		})
		console.log(data);
	}

	// 页面初始化
	onLoad((options) => {
		// 获取路径参数,宠物类别
		petType.value = options.petType
		placeAnOrderForm.value.petType = petType.value
	})
	onShow(() => {
		adresStr.value =
			`${userStore.adresInfo.name || ''}${userStore.adresInfo.phone || ''}${userStore.adresInfo.adres || "请选择地址"}`
		placeAnOrderForm.value.adresId = userStore.adresInfo.id
	})
	// 页面加载完毕
	onReady(() => {
		getPetInfo()
	})
</script>

<style>
	/* 订单外壳 */
	.placeAnOrder-wpa {
		width: 100vw;
		height: 100vh;
		background-color: #F5F5F5;
	}

	.addPackage {
		background-color: aquamarine;
	}

	.addPet {
		display: flex;
	}
</style>