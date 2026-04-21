import App from './App'

// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
	...App
})
app.$mount()
// #endif

// #ifdef VUE3
import {
	createSSRApp
} from 'vue'
import uniLoadMore from '@/uni_modules/uni-load-more/components/uni-load-more/uni-load-more.vue'
import * as Pinia from 'pinia'
export function createApp() {
	const app = createSSRApp(App)
	app.use(Pinia.createPinia())
	app.component('uni-load-more', uniLoadMore)
	return {
		app,
		Pinia
	}
}
// #endif