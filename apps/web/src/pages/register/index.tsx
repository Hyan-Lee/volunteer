import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerApi } from '@/api/register'
import { MonitorPlay } from 'lucide-react'

const Register: React.FC = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    phone: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const validateForm = () => {
    const { username, password, phone } = formData
    if (!username || username.length < 2 || username.length > 20) {
      alert('用户名长度应在2到20个字符之间')
      return false
    }
    if (!password || password.length < 6 || password.length > 20) {
      alert('密码长度应为6-20个字符')
      return false
    }
    if (!/^(?=.*[A-Za-z])(?=.*\d).+$/.test(password)) {
      alert('密码需包含字母和数字')
      return false
    }
    if (!phone || !/^1[3-9]\d{9}$/.test(phone)) {
      alert('请输入有效的手机号')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    try {
      const res: any = await registerApi(formData)
      if (res.code === 200) {
        alert('注册成功')
        setFormData({ username: '', password: '', phone: '' })
        navigate('/login')
      } else if (res.code === 409) {
        alert('该账号已存在')
      } else {
        alert(res.msg || '注册失败')
      }
    } catch (error: any) {
      if (error.response) {
        alert(error.response.data.msg || '注册失败')
      } else {
        alert('网络错误，请稍后重试')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/src/assets/鬼灭.jpg')" }}>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[rgba(42,42,42,0.2)] to-[rgba(0,0,0,0.5)] pointer-events-none"></div>
      
      <div className="absolute top-[7%] left-1/2 transform -translate-x-1/2 text-center w-full z-10">
        <MonitorPlay className="w-12 h-12 text-white/80 mx-auto mb-4 hidden" /> {/* Placeholder for el-icon-reading if needed */}
        <h1 className="text-[5rem] font-['楷体'] relative -top-4 text-white/80 my-[10px] drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
          欢迎加入我们的志愿者管理系统
        </h1>
      </div>

      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[40%] w-[400px] z-20">
        <div className="bg-[rgba(255,255,255,0.85)] p-[30px] rounded-[12px] shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
          <p className="text-[24px] font-bold text-center mb-[25px] text-[#303133]">注册账号</p>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">用户名</label>
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                type="text"
                name="username"
                placeholder="请输入用户名"
                value={formData.username}
                onChange={handleChange}
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">密码</label>
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                type="password"
                name="password"
                placeholder="请输入密码"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">手机号</label>
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                type="number"
                name="phone"
                placeholder="请输入联系方式"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            <div className="mt-6">
              <button
                className="w-full h-[45px] text-[16px] bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-all hover:-translate-y-[2px] hover:shadow-lg active:translate-y-0"
                type="submit"
                disabled={loading}
              >
                {loading ? '注册中...' : '注册账号'}
              </button>
            </div>
            <div className="mt-[20px] text-center text-[14px] text-[#606266]">
              已有账号？
              <Link to="/login" className="text-blue-500 hover:text-blue-700 hover:underline ml-1">
                立即登录
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Register
