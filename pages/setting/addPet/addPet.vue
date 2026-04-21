<template>
	<view class="container">
		<view class="form-container">
			<view class="form-item">
				<text class="label">宠物姓名</text>
				<input class="input" placeholder="请输入宠物姓名" v-model="petForm.username" />
			</view>

			<view class="form-item">
				<text class="label">宠物种类</text>
				<picker mode="selector" :range="petTypes" @change="onPetTypeChange">
					<view class="picker">
						{{ selectedPetType || '请选择宠物种类' }}
					</view>
				</picker>
			</view>

			<view class="form-item">
				<text class="label">年龄</text>
				<input class="input" type="number" placeholder="请输入宠物年龄,纯数字" v-model="petForm.age" />
			</view>

			<view class="form-item">
				<text class="label">宠物照片</text>
				<view class="upload-container">
					<view class="upload-area" @click="chooseImage" v-if="!petForm.imageUrl">
						<text class="upload-text">点击上传照片</text>
					</view>
					<image v-else :src="petForm.imageUrl" class="uploaded-image" @click="chooseImage" />
				</view>
			</view>

			<button class="submit-btn" @tap="addPet" :disabled="isSubmitting">
				{{ isSubmitting ? '提交中...' : '添加宠物' }}
			</button>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		reactive
	} from 'vue'
	import config from "/static/config/config.json"
	import {
		useUserStore
	} from '@/store/user'
	const userStore = useUserStore()

	// 表单数据
	const petForm = reactive({
		userId: 0,
		username: '',
		type: '',
		age: '',
		imageUrl: ''
	})

	// 宠物种类选项
	const petTypes = ref(['猫', '狗'])
	const selectedPetType = ref('')
	const isSubmitting = ref(false)

	// 宠物种类选择事件
	const onPetTypeChange = (e) => {
		const selectedIndex = e.detail.value
		selectedPetType.value = petTypes.value[selectedIndex]
		petForm.type = selectedPetType.value
	}

	// 选择图片
	const chooseImage = () => {
		uni.chooseImage({
			count: 1,
			success: (photo) => {
				uni.uploadFile({
					url: `${config.url}/upload/uploadPetImage`,
					filePath: photo.tempFilePaths[0], // 临时照片位置
					name: 'file',
					success: (res) => {
						const result = JSON.parse(res.data)
						console.log(result);
						if (result.data.code === 1) {
							uni.showToast({
								title: "上传图片成功",
								icon: 'success'
							})
							petForm.imageUrl = result.data.data
						}
					},
					// 上传失败关闭动画
					fail: (err) => {
						uni.showToast({
							title: '上传图片失败:' + err.message,
							icon: 'none'
						})
						console.log(err);
					}
				})
			}
		})
	}

	// 表单验证
	const validateForm = () => {
		if (!petForm.username) {
			uni.showToast({
				title: '请输入宠物姓名',
				icon: 'none'
			})
			return false
		}
		if (!petForm.type) {
			uni.showToast({
				title: '请选择宠物种类',
				icon: 'none'
			})
			return false
		}
		if (!petForm.age) {
			uni.showToast({
				title: '请输入宠物年龄',
				icon: 'none'
			})
			return false
		}
		if (!petForm.imageUrl) {
			uni.showToast({
				title: '请上传宠物照片',
				icon: 'none'
			})
			return false
		}
		return true
	}

	// 添加宠物
	const addPet = () => {
		if (!validateForm()) {
			return
		}
		petForm.userId = userStore.userInfo.id
		isSubmitting.value = true
		uni.request({
			url: `${config.url}/petinfo`,
			method: 'POST',
			data: petForm,
			success: (res) => {
				console.log(res);
				if (res.data.code === 1) {
					uni.showToast({
						title: "添加宠物成功",
						icon: "success"
					})
					// 重置表单
					Object.assign(petForm, {
						username: '',
						type: '',
						age: '',
						imageUrl: ''
					})
					selectedPetType.value = '';
					isSubmitting.value = false;
					uni.showToast({
						title:"添加宠物成功",
						icon:"success"
					})
					// 返回上一页
					uni.navigateBack()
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
</script>

<style scoped>
	.container {
		padding: 20rpx;
		background-color: #f5f5f5;
		min-height: 100vh;
	}

	.form-container {
		background-color: #ffffff;
		border-radius: 20rpx;
		padding: 30rpx;
	}

	.form-item {
		margin-bottom: 40rpx;
	}

	.label {
		display: block;
		font-size: 32rpx;
		color: #333333;
		margin-bottom: 15rpx;
		font-weight: bold;
	}

	.input {
		height: 80rpx;
		padding: 0 20rpx;
		border: 2rpx solid #e0e0e0;
		border-radius: 10rpx;
		font-size: 28rpx;
	}

	.picker {
		height: 80rpx;
		line-height: 80rpx;
		padding: 0 20rpx;
		border: 2rpx solid #e0e0e0;
		border-radius: 10rpx;
		font-size: 28rpx;
		color: #666666;
	}

	.upload-container {
		display: flex;
		justify-content: center;
	}

	.upload-area {
		width: 200rpx;
		height: 200rpx;
		border: 2rpx dashed #cccccc;
		border-radius: 10rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #fafafa;
	}

	.upload-text {
		color: #999999;
		font-size: 28rpx;
	}

	.uploaded-image {
		width: 200rpx;
		height: 200rpx;
		border-radius: 10rpx;
	}

	.submit-btn {
		background-color: #007aff;
		color: white;
		border-radius: 10rpx;
		height: 80rpx;
		line-height: 80rpx;
		font-size: 32rpx;
	}

	.submit-btn[disabled] {
		background-color: #cccccc;
	}
</style>