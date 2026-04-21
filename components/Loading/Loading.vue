<template>
	<view class="box" style="width: 250rpx;height: 250rpx;position: fixed;top: 50%;left: 50%;transform: translate(-50%,-50%);">
		<view class="image">
			<image src="/static/images/icon/lv_0_20251120193141.gif" mode=""></image>
		</view>
		<view class="title">
			<text>AI识别中{{str}}</text>
		</view>
	</view>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

	const str = ref("")
	const count = ref(0)
	const timerId = ref(null)
	
	const startTimer = () => {
		// 避免重复开启定时器
		if(timerId.value){
			clearInterval(timerId.value)
		}
		timerId.value = setInterval(()=>{
			if(count.value < 3){
				str.value += "."
				count.value++
			}else{
				str.value = ""
				count.value = 0
			}
		},500)
	}
	
	onMounted(()=>{
		startTimer()
	})
	
	onUnmounted(()=>{
		if(timerId.value){
			clearInterval(timerId.value)
			timerId.value = null
		}
	})
	
	
</script>

<style>
	.box{
		display: flex;
		flex-direction: column;
	}
	.image{
		width: 100%;
		height: 45%;
		text-align: center;
	}
	.image image{
		width: 100rpx;
		height: 100rpx;
	}
	.title{
		width: 100%;
		height: 50%;
		text-align: center;
		color: #888888;
	}
</style>