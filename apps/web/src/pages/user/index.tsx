import React, { useEffect, useState } from 'react'
import { queryPageApi, queryInfoApi, queryName, updateApi, deleteApi } from '@/api/user'
import { Edit, Trash2, Search, RefreshCw, X } from 'lucide-react'
import dayjs from 'dayjs'

const User: React.FC = () => {
  const [userList, setUserList] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [size, setSize] = useState(10)
  const [total, setTotal] = useState(0)
  const [searchKeyword, setSearchKeyword] = useState('')

  // Dialog state
  const [dialogVisible, setDialogVisible] = useState(false)
  const [dialogTitle, setDialogTitle] = useState('新增用户')
  const [currentUser, setCurrentUser] = useState<any>({
    userId: '',
    username: '',
    password: '',
    phone: ''
  })

  const search = async () => {
    setLoading(true)
    try {
      let result: any
      // Exact ID search
      if (searchKeyword && !isNaN(Number(searchKeyword))) {
        result = await queryInfoApi(searchKeyword)
        if (result.code === 200) {
          setUserList(result.data ? [result.data] : [])
          setTotal(result.data ? 1 : 0)
        } else {
          setUserList([])
          setTotal(0)
        }
      } 
      // Exact Username search (simplified logic from Vue)
      else if (searchKeyword) {
         // Note: The original logic had separate branches for ID vs Username vs Keyword. 
         // Here simplified to keyword search via queryPageApi if it's not an ID, 
         // or we can try queryName if we want exact match. 
         // Let's stick to queryPageApi for general search as it's more flexible usually.
         const params = {
          page: page,
          size: size,
          keyword: searchKeyword
        }
        result = await queryPageApi(params)
        if (result.code === 200) {
          setUserList(result.data.records || [])
          setTotal(result.data.total || 0)
        }
      }
      // General List
      else {
        const params = {
          page: page,
          size: size,
          keyword: searchKeyword
        }
        result = await queryPageApi(params)
        if (result.code === 200) {
          setUserList(result.data.records || [])
          setTotal(result.data.total || 0)
        }
      }
    } catch (error) {
      console.error('Search failed', error)
      alert('查询失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    search()
  }, [page, size])

  const handleReset = () => {
    setSearchKeyword('')
    setPage(1)
    setTimeout(search, 0) // ensure state update
  }

  const handleDelete = async (userId: string | number) => {
    if (window.confirm('确认删除用户吗?')) {
      try {
        const result: any = await deleteApi(userId)
        if (result.code === 200 || result.data === true) {
          alert('删除成功')
          search()
        } else {
          alert(result.msg || '删除失败')
        }
      } catch (error) {
        alert('删除请求失败')
      }
    }
  }

  const handleEdit = (user: any) => {
    setCurrentUser({ ...user })
    setDialogTitle('修改用户信息')
    setDialogVisible(true)
  }

  const handleSave = async () => {
    if (!currentUser.username) {
      alert('请输入用户名')
      return
    }
    if (!currentUser.password) {
      alert('请输入密码')
      return
    }
    
    try {
      const result: any = await updateApi(currentUser)
      if (result.code === 200) {
        alert('保存成功')
        setDialogVisible(false)
        search()
      } else {
        alert(result.msg || '保存失败')
      }
    } catch (error) {
      alert('保存失败')
    }
  }

  const formatTime = (time: string) => {
    if (!time) return '--'
    return dayjs(time).format('YYYY-MM-DD HH:mm:ss')
  }

  return (
    <div className="bg-white/60 p-5 rounded shadow-sm">
      <h1 className="text-xl font-medium text-gray-500 mb-5 border-b pb-2">用户管理</h1>

      {/* Search Bar */}
      <div className="bg-white/50 p-4 rounded border border-white/20 mb-4 flex gap-4">
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">用户名/ID:</label>
          <input 
            className="border rounded px-3 py-1.5 text-sm outline-none focus:border-blue-500"
            placeholder="请输入用户名或ID"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
        </div>
        <button 
          onClick={search}
          className="bg-blue-500 text-white px-4 py-1.5 rounded text-sm hover:bg-blue-600 flex items-center gap-1"
        >
          <Search size={14} /> 查询
        </button>
        <button 
          onClick={handleReset}
          className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded text-sm hover:bg-gray-200 flex items-center gap-1"
        >
          <RefreshCw size={14} /> 重置
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white/50 rounded border border-gray-200">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50/70 text-gray-700 font-medium">
            <tr>
              <th className="px-4 py-3 border-b text-center">用户ID</th>
              <th className="px-4 py-3 border-b text-center">用户名</th>
              <th className="px-4 py-3 border-b text-center">登录密码</th>
              <th className="px-4 py-3 border-b text-center">创建时间</th>
              <th className="px-4 py-3 border-b text-center">更新时间</th>
              <th className="px-4 py-3 border-b text-center">联系方式</th>
              <th className="px-4 py-3 border-b text-center">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr><td colSpan={7} className="text-center py-10 text-gray-500">加载中...</td></tr>
            ) : userList.length === 0 ? (
              <tr><td colSpan={7} className="text-center py-10 text-gray-500">暂无数据</td></tr>
            ) : (
              userList.map((user) => (
                <tr key={user.userId} className="hover:bg-blue-50/30 transition-colors">
                  <td className="px-4 py-3 text-center">{user.userId}</td>
                  <td className="px-4 py-3 text-center">{user.username}</td>
                  <td className="px-4 py-3 text-center text-gray-400">******</td>
                  <td className="px-4 py-3 text-center text-gray-600">{formatTime(user.createTime)}</td>
                  <td className="px-4 py-3 text-center text-gray-600">{formatTime(user.updateTime)}</td>
                  <td className="px-4 py-3 text-center">{user.phone || '--'}</td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => handleEdit(user)}
                        className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600 flex items-center gap-1"
                      >
                        <Edit size={12} /> 编辑
                      </button>
                      <button 
                        onClick={() => handleDelete(user.userId)}
                        className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600 flex items-center gap-1"
                      >
                        <Trash2 size={12} /> 删除
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex justify-end items-center gap-2">
        <span className="text-sm text-gray-600">共 {total} 条</span>
        <button 
          disabled={page === 1}
          onClick={() => setPage(p => p - 1)}
          className="px-3 py-1 border rounded text-sm disabled:opacity-50 hover:bg-gray-50"
        >
          上一页
        </button>
        <span className="text-sm text-gray-600">第 {page} 页</span>
        <button 
          disabled={userList.length < size}
          onClick={() => setPage(p => p + 1)}
          className="px-3 py-1 border rounded text-sm disabled:opacity-50 hover:bg-gray-50"
        >
          下一页
        </button>
        <select 
          value={size} 
          onChange={(e) => setSize(Number(e.target.value))}
          className="border rounded px-2 py-1 text-sm"
        >
          <option value={10}>10条/页</option>
          <option value={20}>20条/页</option>
          <option value={50}>50条/页</option>
        </select>
      </div>

      {/* Edit Dialog (Modal) */}
      {dialogVisible && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[500px] p-6 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h3 className="text-lg font-bold text-gray-800">{dialogTitle}</h3>
              <button onClick={() => setDialogVisible(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="w-20 text-right text-sm font-bold text-gray-700">用户ID</label>
                <input 
                  disabled
                  value={currentUser.userId}
                  className="flex-1 border rounded px-3 py-2 text-sm bg-gray-100 text-gray-500"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-20 text-right text-sm font-bold text-gray-700">用户名称</label>
                <input 
                  value={currentUser.username}
                  onChange={e => setCurrentUser({...currentUser, username: e.target.value})}
                  className="flex-1 border rounded px-3 py-2 text-sm focus:border-blue-500 outline-none"
                  placeholder="请输入用户名称"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-20 text-right text-sm font-bold text-gray-700">登录密码</label>
                <input 
                  value={currentUser.password}
                  onChange={e => setCurrentUser({...currentUser, password: e.target.value})}
                  className="flex-1 border rounded px-3 py-2 text-sm focus:border-blue-500 outline-none"
                  placeholder="请输入登录密码"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-20 text-right text-sm font-bold text-gray-700">联系方式</label>
                <input 
                  value={currentUser.phone}
                  onChange={e => setCurrentUser({...currentUser, phone: e.target.value})}
                  className="flex-1 border rounded px-3 py-2 text-sm focus:border-blue-500 outline-none"
                  placeholder="请输入联系方式"
                />
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button 
                onClick={() => setDialogVisible(false)}
                className="px-4 py-2 border rounded text-sm text-gray-600 hover:bg-gray-50"
              >
                取消
              </button>
              <button 
                onClick={handleSave}
                className="px-4 py-2 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default User
