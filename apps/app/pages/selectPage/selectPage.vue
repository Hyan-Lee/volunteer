<template>
	<view class="container">
		<!-- <view class="header">
			<view class="nav-bar">
				<u-icon class="back-icon" name="arrow-left" size="20" color="#333333" @click="handleBack"></u-icon>
				<text class="title">选择学期</text>
			</view>
		</view> -->

		<view class="content">
			<view class="select-box" @click="showTermPicker = true">
				<view class="select-trigger">
					<text class="select-text">{{ selectedTermText || '请选择学期' }}</text>
					<u-icon name="arrow-down" size="24" color="#666"></u-icon>
				</view>
			</view>
			
		</view>
		
		<u-picker :show="showTermPicker" :columns="[termOptions]" @confirm="handlePickerTerm"
			@cancel="showTermPicker = false" @close="showTermPicker = false"></u-picker>
			
		<view class="footer">
			<u-button class="confirm-btn" :text="getButtonText" :disabled="!selectedTermValue"
				:color="!selectedTermValue ? '#cccccc' : '#2979ff'" shape="circle" @click="handleConfirm"></u-button>
		</view>
	</view>
</template>

<script setup>
	import {
		ref,
		onMounted,
		computed
	} from 'vue';
	import api from '@/api/api';
	import { useDataStore } from '@/store/store.js'; 
	const selectedTermValue = ref(null);
	const dataStore = useDataStore();
	const showTermPicker = ref(false);

	// 处理picker确认事件
	const handlePickerTerm = (e) => {
		console.log("选中的值:", e);
		const selectedItem = e.value[0];
		selectedTermValue.value = selectedItem.value;
		showTermPicker.value = false;
	};
	
	const getButtonText = computed(() => {
		if (!selectedTermValue.value) {
			return '请选择学期'
		}

		return '确定'
	})
	const termOptions = ref([{
		value: 2,
		text: '2024-2025-2'
	}]);


	// 添加计算属性来显示选中的文本
	const selectedTermText = computed(() => {
		if (!selectedTermValue.value) return '';
		const selected = termOptions.value.find(item => item.value === selectedTermValue.value);
		return selected ? selected.text : '';
	});

	const handleBack = () => {
		uni.navigateBack();
	};


	const fetchTermData = async () => {
		// 模拟后端返回的数据
		/* const response = {
			code: 200,
			msg: null,
			data: [{
					batchCode: '2024-2025-2',
					batchId: 2,
				},
				{
					batchCode: '2023-2024-1',
					batchId: 1,
				},
			],
		}; */

		const data = {
			page: 1,
			size: 20,
		}
		const response = await api.getTerm(data)
		
		if (response.code === 200 ) {
			termOptions.value = response.data.map((item) => ({
				value: String(item.batchId), // 确保 value 是字符串
				text: item.batchCode
			}));

			// 设置默认选中项
			if (termOptions.value.length > 0 && !selectedTermValue.value) {
				selectedTermValue.value = termOptions.value[0].value;
			}
		} else {
			uni.showToast({
				title: response.msg,
				icon: 'none'
			});
		}
	};


	const handleConfirm = async () => {
		console.log(selectedTermValue.value)
		if (!selectedTermValue.value) return;

		const selectedTerm = termOptions.value.find(item => item.value === selectedTermValue.value);

		if (selectedTerm) {
			const result = {
				batchId: selectedTerm.value,
				batchCode: selectedTerm.text
			};

			console.log(result)
			const response = await api.submitTerm(result)
				if (response.data.code === 200) {
					uni.showToast({
						title: '选择成功',
						icon: 'none'
					});

					// 持久化并写入 store
					dataStore.setBatchId(selectedTerm.value)
					uni.setStorageSync('batchId', selectedTerm.value)
					// 根据角色跳转到对应主页（1 学生，否则教师）
					const role = dataStore.role ?? uni.getStorageSync('userRole');
					if (String(role) === '1') {
						uni.reLaunch({ url: '/pages/studentPage/studentPage' });
					} else {
						uni.reLaunch({ url: '/pages/teacherHomePage/teacherHomePage' });
					}
			} else {
				uni.showToast({
					title: response.msg,
					icon: 'none'
				});
			}
		} else {
			uni.showToast({
				title: '请选择学期',
				icon: 'none'
			});
		}
	};
	onMounted(async () => {
		await fetchTermData();
	});
</script>

<style>
.container {
    display: flex;
    flex-direction: column;
    height: 100vh;
    background-color: #f5f5f5;
}

.nav-bar {
    position: relative;
    display: flex;
    align-items: center;
    height: 88rpx;
    padding: 0 32rpx;
    background-color: #ffffff;
    border-bottom: 1px solid #f0f0f0;
}

.nav-bar .back-icon {
    padding: 8rpx;
}

.nav-bar .title {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    font-size: 32rpx;
    font-weight: 500;
    color: #333333;
}

.content {
    flex: 1;
    padding: 20px;
}

.content .select-box {
    background: #ffffff;
    border-radius: 12rpx;
    padding: 20rpx;
}

.footer {
    padding: 32rpx;
}

.footer .confirm-btn {
    height: 88rpx;
    font-size: 32rpx;
}

/* uView 组件样式覆盖 */
:deep(.u-select__body) {
    border: none !important;
}

:deep(.u-select__item) {
    height: 80rpx !important;
    line-height: 80rpx !important;
    padding: 0 24rpx !important;
}
</style>