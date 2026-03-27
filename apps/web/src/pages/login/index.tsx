import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginApi } from '@/api/login'
import { useAppDispatch } from '@/store/hooks'
import { login } from '@/store/userSlice'
import { toast } from 'react-hot-toast'

const Login: React.FC = () => {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.username || !formData.password) {
      toast.error('请输入用户名和密码')
      return
    }

    setLoading(true)
    try {
      const result: any = await loginApi(formData)
      console.log('登录响应:', result)

      if (result.code === 200) {
        toast.success(result.data || '登录成功')
        
        const userInfo = {
          name: result.data.username,
          userId: result.data.userId
        }
        
        // Dispatch login action to Redux store
        dispatch(login({
          userInfo,
          token: result.data.token
        }))
        
        navigate('/index')
      } else {
        toast.error(result.msg || '登录失败，请重试')
      }
    } catch (error: any) {
      console.error('登录错误:', error)
      if (error.response) {
        if (error.response.status === 400) {
          toast.error('请求格式错误，请检查用户名和密码')
        } else if (error.response.status === 401) {
          toast.error('认证失败，请检查凭证')
        } else {
          toast.error(`服务器错误 ${error.response.status}`)
        }
      } else {
        toast.error('登录失败，请检查网络连接')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setFormData({ username: '', password: '' })
  }

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/src/assets/鬼灭.jpg')" }}>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-[400px] p-[30px] m-0 border border-[#e0e0e0] rounded-[10px] shadow-[0_0_10px_rgba(0,0,0,0.5)] bg-[rgba(237,235,235,0.5)]">
        <h2 className="text-[30px] font-bold text-center mb-[30px] text-[#515050] font-['楷体']">志愿系统后台</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
              用户名
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="username"
              name="username"
              type="text"
              placeholder="请输入用户名"
              value={formData.username}
              onChange={handleChange}
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              密码
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
              id="password"
              name="password"
              type="password"
              placeholder="请输入密码"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full h-[40px] transition-all hover:-translate-y-[2px] hover:shadow-md active:translate-y-0"
              type="submit"
              disabled={loading}
            >
              {loading ? '登录中...' : '登 录'}
            </button>
            <button
              className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full h-[40px] transition-all hover:-translate-y-[2px] hover:shadow-md active:translate-y-0"
              type="button"
              onClick={handleReset}
            >
              重 置
            </button>
          </div>
          <div className="mt-4 text-center text-[#303030] text-sm">
            <span>没有账号，</span>
            <Link to="/register" className="text-[#409EFF] hover:text-[#79bbff] hover:underline ml-[6px] transition-colors">
              点击注册
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
