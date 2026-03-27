<template>
	<view class="login-page">
		<view class="login-container">
			<view class="logo-section">
				<view class="logo">
					<image class="logo-image" src="/static/logo1.png" mode="aspectFit" />
				</view>
				<text class="system-title">智课云</text>
				<text class="welcome-text">AI排课 让排课更方便</text>
			</view>

			<view class="form-section">
				<view class="input-container">
					<view class="toggle-buttons">
						<text :class="['toggle-btn', isLogin ? 'active' : '']" @click="switchMode(true)">登录</text>
						<text :class="['toggle-btn', !isLogin ? 'active' : '']" @click="switchMode(false)">注册</text>
					</view>


					<view class="input-group">
					<u-icon type="person" size="20" color="#666"></u-icon>
					<input v-model="username" class="input-field" type="text" placeholder="请输入用户名"
						placeholder-class="placeholder" />
				</view>

				<view class="input-group">
					<u-icon type="locked" size="20" color="#666"></u-icon>
					<input v-model="password" class="input-field" :type="showPassword ? 'text' : 'password'"
						placeholder="请输入密码" placeholder-class="placeholder" />
					<u-icon :type="showPassword ? 'eye-filled' : 'eye-slash-filled'" size="20" color="#666"
						@click="togglePasswordVisibility"></u-icon>
				</view>
				</view>

				<button v-if="isLogin" class="login-btn" @click="handleLogin">登 录</button>
				<button v-else class="login-btn" @click="handleLogin">注 册</button>

				<view class="other-login">
					<view class="divider">
						<view class="line"></view>
						<text class="divider-text">其他登录方式</text>
						<view class="line"></view>
					</view>
					<view class="social-icons">
						<view class="icon-wrapper" @click="handleSocialLogin('微信')">
							<image src="/static/wechat.png" mode="aspectFit" />
						</view>
						<view class="icon-wrapper" @click="handleSocialLogin('手机号')">
							<image src="/static/phone.png" mode="aspectFit" />
						</view>
					</view>

					<view class="footer">
						<text class="copyright">© 2025 智慧排课系统 版权所有</text>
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
	import api from '@/api/api.js'
	import {
		useDataStore
	} from '@/store/store.js';
	const logoUrl = 'https://ai-public.mastergo.com/ai/img_res/c8e1c5940531ada0931481e06c67eaa2.jpg';

	const username = ref('');
	const password = ref('');
	const showPassword = ref(false);
	const rememberPassword = ref(false);
	const isPhoneLogin = ref(false);
	const isLogin = ref(true);
	const dataStore = useDataStore();
	const togglePasswordVisibility = () => {
		showPassword.value = !showPassword.value;
	};
	const switchMode = (mode) => {
		isLogin.value = mode;
	};

	const handleLogin = async () => {

		if (!username.value || !password.value) {
			uni.showToast({
				title: '请输入用户名和密码',
				icon: 'none'
			});
			return;
		}
		// 处理登录逻辑
		console.log('登录信息：', {
			username: username.value,
			password: password.value,
			rememberPassword: rememberPassword.value
		});
		const data = {
			username: username.value,
			password: password.value,
		}
	try {
		const res1 = await api.login(data);
		console.log('login response raw:', res1)
		// 兼容不同返回结构：有的场景返回 { data: {...} }，有的直接返回 {...}
		const res = (res1 && typeof res1 === 'object' && 'data' in res1) ? res1.data : res1;
		if (!res || typeof res.code === 'undefined') {
			uni.showToast({ title: '登录返回异常', icon: 'none' });
			return;
		}
		if (res.code === 200) {
			uni.showToast({
				title: '登录成功',
				icon: 'none'
			});
			uni.setStorageSync('userToken', res.data.token);
			// 持久化必要的登录态信息，便于应用重启后自动跳转
			uni.setStorageSync('userRole', res.data.flag);
			uni.setStorageSync('userId', res.data.userId);

			dataStore.setRole(res.data.flag);
			console.log(res.data)
			dataStore.setUserId(res.data.userId);
			console.log(dataStore.userId)
			console.log(res.data.batchId)

			if (!res.data.batchId) {

				uni.navigateTo({
					url: '/pages/selectPage/selectPage'
				});
			} else {
				dataStore.setBatchId(res.data.batchId);
				uni.setStorageSync('batchId', res.data.batchId);
				console.log(res.data.flag)
				if (res.data.flag === 0)
					uni.navigateTo({
						url: '/pages/studentPage/studentPage'
					});
				else {
					 uni.navigateTo({
						url: '/pages/teacherHomePage/teacherHomePage'
					}); 
				}
			}
		} else {
			uni.showToast({ title: res.msg || '登录失败', icon: 'none' });
		}
	} catch (err) {
		console.error('login error:', err);
		uni.showToast({ title: '网络或服务器错误', icon: 'none' });
	}
	};

	const handleForgetPassword = () => {
		uni.showToast({
			title: '忘记密码功能开发中',
			icon: 'none'
		});
	};

	const switchLoginType = () => {
		isPhoneLogin.value = !isPhoneLogin.value;
	};

	const handleSocialLogin = (type) => {
		uni.showToast({
			title: `${type}登录功能开发中`,
			icon: 'none'
		});
	};
</script>

<style>
	page {
		height: 100%;
		width: 100vw;
	}

	.login-page {
		height: 100%;
		display: flex;
		flex-direction: column;
		/* background: radial-gradient(circle at center 23%, #bba3e798 0%,  #adacf32f 36%,#f2edffb0 40%,#ffffff 100%); */
		background: url('/static/loginBc2.jpg') center/cover no-repeat fixed;
    	background-size: 100% 100%;
	}
	

	.login-container {
		flex: 1;
		padding: 0 60rpx;
		display: flex;
		flex-direction: column; 
		align-items: center;
		position: relative;
		background-color: #fff2f248;
		backdrop-filter: blur(20px);
		-webkit-backdrop-filter: blur(10px);
		height: 100%;
	}

	.logo-section {
		margin-top: 160rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.logo{
		background-color: #ffffffdc;
		margin-bottom: 40rpx;
		display: flex;
		border-radius: 40%;
		padding: 20rpx;
	}
	.logo-image {
		width: 130rpx;
		height: 130rpx;;
		position: relative;
		margin:auto;
		right: 4rpx;
	}

	.system-title {
		font-size: 26px;
		color: #fffffff8;
		margin-bottom: 30rpx;
	}

	.welcome-text {
		font-size: 14px;
		color: #ffffffe1;
		margin-bottom: 70rpx;                                      
	}

	.form-section {
		width: 100%;
	}

	.input-container{
		background-color: #ffffff85;
		border-radius: 30rpx;
		height: 500rpx;
		box-shadow: 0 6px 10px 6px rgba(97, 79, 112, 0.26);
	}
	.toggle-buttons {
    display: flex;
    justify-content: center;
    margin-bottom: 10rpx;
    position: relative;
    top: 10rpx;
}

.toggle-btn {
    padding: 20rpx 40rpx;
    margin: 0 20rpx;
    font-size: 32rpx;
    color: #666;
    position: relative;
}

.toggle-btn.active {
    color: #8763b6;
    font-weight: bold;
}

.toggle-btn.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 40rpx;
    height: 4rpx;
    background: #8763b6;
    border-radius: 2rpx;
}
	.input-group {
		display: flex;
		align-items: center;
		background-color: transparent;
		padding: 18rpx 0rpx;
		/* border-radius: 40rpx; */
		margin-bottom: 30rpx;
		/* box-shadow: 0 2px 4px rgba(0, 0, 0, 0.089); */
		/* border:1.5px solid #74588a9d; */
		border-bottom: 1.5px solid #9c9c9c81;
		width: 80%;
		margin-bottom:60rpx;
		margin-left: auto;
		margin-right: auto;
		left: 0;
		right: 0;
		top:60rpx;
		position: relative;
	}

	.input-field {
		flex: 1;
		margin-left: 20rpx;
		font-size: 14px;
	}

	.placeholder {
		color: #999;
	}

	.options-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 40rpx;
	}

	.remember-pwd {
		display: flex;
		align-items: center;
		font-size: 14px;
		color: #666;
	}

	.forget-pwd {
		font-size: 14px;
		color: #4A90E2;
	}

	.login-btn {
		width: 60%;
		height: 88rpx;
		line-height: 88rpx;
		background: linear-gradient(135deg, #8763b6 0%, #b69dfa 100%);
		color: #ffffff;
		font-size: 16px;
		border-radius: 44rpx;
		margin-bottom: 30rpx;
		position: relative;
		top:-40rpx;
	}

	.other-login {
		margin-top: 30rpx;
		position: relative;
		top:50rpx;
	}

	.divider {
		display: flex;
		align-items: center;
		margin-bottom: 30rpx;
		position: relative;
		top:-60rpx
	}

	.line {
		flex: 1;
		height: 1px;
		background-color: #b3b3b3;
	}

	.divider-text {
		padding: 0 30rpx;
		font-size: 14px;
		color: #888888;
	}

	.social-icons {
		display: flex;
		justify-content: center;
		gap: 60rpx;
	}

	.icon-wrapper {
		width: 70rpx;
		height: 70rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #ffffff93;
		border-radius: 50%;
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
		padding: 5px;
	}

	.footer {
		padding: 40rpx 0;
		text-align: center;
	}

	.copyright {
		font-size: 12px;
		color: #999;
		position: relative;
		top:80rpx;
	}
</style>