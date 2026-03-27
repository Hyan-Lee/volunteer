import React, { useEffect, useState, useRef } from 'react'
import { queryPageApi, addApi, updateApi, deleteApi, uploadApi, auditApi } from '@/api/organization'
import { Edit, Trash2, Search, RefreshCw, X, Plus, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

const Organization: React.FC = () => {
  const [orgList, setOrgList] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [size, setSize] = useState(10)
  const [total, setTotal] = useState(0)
  
  // Search state
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState('')

  // Dialog state
  const [dialogVisible, setDialogVisible] = useState(false)
  const [dialogTitle, setDialogTitle] = useState('新增组织')
  const [currentOrg, setCurrentOrg] = useState<any>({
    name: '',
    description: '',
    contactInfo: '',
    logoUrl: '',
    status: 0 // Default to pending or some value
  })
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  const search = async () => {
    setLoading(true)
    try {
      const params: any = {
        current: page,
        size: size,
        keyword: keyword ? `%${keyword}%` : ''
      }
      if (status !== '') {
        params.status = status
      }

      const result: any = await queryPageApi(params)
      if (result.code === 200) {
        if (Array.isArray(result.data.records)) {
          // Filter logic from Vue: item.organizationId && item.contactInfo && !item.username
          const list = result.data.records.filter((item: any) => 
            item?.organizationId && item?.contactInfo && !item?.username
          )
          setOrgList(list)
        } else {
          setOrgList([])
        }
        setTotal(result.data.total || 0)
      } else {
        alert(result.msg || '查询失败')
        setOrgList([])
        setTotal(0)
      }
    } catch (error) {
      console.error('Search failed', error)
      alert('网络请求失败')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    search()
  }, [page, size])

  const handleReset = () => {
    setKeyword('')
    setStatus('')
    setPage(1)
    setTimeout(search, 0)
  }

  const handleDelete = async (orgId: string | number) => {
    if (window.confirm('您确认删除该组织吗?')) {
      try {
        const result: any = await deleteApi(orgId)
        if (result.code === 200) {
          alert('删除成功')
          search()
        } else {
          alert(result.msg || '删除失败')
        }
      } catch (error) {
        alert('删除失败')
      }
    }
  }

  const handleEdit = (org: any) => {
    setCurrentOrg({ ...org })
    setDialogTitle('修改组织')
    setDialogVisible(true)
  }

  const handleAdd = () => {
    setCurrentOrg({ name: '', description: '', contactInfo: '', logoUrl: '', status: 0 })
    setDialogTitle('新增组织')
    setDialogVisible(true)
  }

  const handleSave = async () => {
    if (!currentOrg.name || currentOrg.name.length < 2) {
      alert('请输入有效的组织名称')
      return
    }
    if (!currentOrg.contactInfo) {
      alert('请输入联系方式')
      return
    }

    try {
      let result: any
      if (currentOrg.organizationId) {
        result = await updateApi(currentOrg)
      } else {
        result = await addApi(currentOrg)
      }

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

  const handleAudit = async (orgId: string | number, auditStatus: number) => {
    try {
      const result: any = await auditApi(orgId, auditStatus)
      if (result.code === 200) {
        alert('审核操作成功')
        search()
      } else {
        alert(result.msg || '审核操作失败')
      }
    } catch (error) {
      alert('审核操作失败')
    }
  }

  const openAuditDialog = (org: any) => {
    // Simple custom confirmation since window.confirm returns bool
    // In a real app, use a proper modal. Here mimicking the Vue logic with two confirms or a prompt?
    // Vue code: Confirm dialog with "Pass" and "Reject" buttons.
    // Simplification: Use window.confirm for Pass, if cancelled ask if Reject? No that's bad UX.
    // Let's just add two buttons in the table or a custom small dialog.
    // For now, I'll use a simple prompt: "输入 1 通过，输入 2 拒绝"
    const choice = window.prompt(`审核组织: ${org.name}\n输入 1 通过\n输入 2 拒绝`)
    if (choice === '1') {
      handleAudit(org.organizationId, 1)
    } else if (choice === '2') {
      handleAudit(org.organizationId, 2)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size / 1024 / 1024 > 10) {
      alert('图片大小不能超过10MB!')
      return
    }

    try {
      const formData = new FormData()
      formData.append('file', file)
      const result: any = await uploadApi(formData)
      if (result.code === 200) {
        setCurrentOrg({ ...currentOrg, logoUrl: result.data })
        alert('上传成功')
      } else {
        alert(result.msg || '上传失败')
      }
    } catch (error) {
      alert('上传异常')
    }
  }

  return (
    <div className="bg-white/60 p-5 rounded shadow-sm">
      <h1 className="text-xl font-medium text-gray-500 mb-5 border-b pb-2">志愿组织管理</h1>

      {/* Search Bar */}
      <div className="bg-white/50 p-4 rounded border border-white/20 mb-4 flex gap-4 flex-wrap items-center">
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">组织名称:</label>
          <input 
            className="border rounded px-3 py-1.5 text-sm outline-none focus:border-blue-500"
            placeholder="请输入组织名称"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">状态:</label>
          <select 
            value={status} 
            onChange={(e) => setStatus(e.target.value)}
            className="border rounded px-3 py-1.5 text-sm outline-none focus:border-blue-500 min-w-[100px]"
          >
            <option value="">全部</option>
            <option value="0">待审核</option>
            <option value="1">已通过</option>
            <option value="2">已拒绝</option>
          </select>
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
          <RefreshCw size={14} /> 清空
        </button>
      </div>

      <div className="mb-4">
        <button 
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600 flex items-center gap-1 inline-flex"
        >
          <Plus size={16} /> 新增组织
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white/50 rounded border border-gray-200">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50/70 text-gray-700 font-medium">
            <tr>
              <th className="px-4 py-3 border-b text-center">组织ID</th>
              <th className="px-4 py-3 border-b text-center">组织名称</th>
              <th className="px-4 py-3 border-b text-center">联系方式</th>
              <th className="px-4 py-3 border-b text-center">头像</th>
              <th className="px-4 py-3 border-b text-center">活动状态</th>
              <th className="px-4 py-3 border-b text-center">审核</th>
              <th className="px-4 py-3 border-b text-center">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr><td colSpan={7} className="text-center py-10 text-gray-500">加载中...</td></tr>
            ) : orgList.length === 0 ? (
              <tr><td colSpan={7} className="text-center py-10 text-gray-500">暂无数据</td></tr>
            ) : (
              orgList.map((org) => (
                <tr key={org.organizationId} className="hover:bg-blue-50/30 transition-colors">
                  <td className="px-4 py-3 text-center">{org.organizationId}</td>
                  <td className="px-4 py-3 text-center">{org.name}</td>
                  <td className="px-4 py-3 text-center">{org.contactInfo}</td>
                  <td className="px-4 py-3 text-center">
                    <img 
                      src={org.logoUrl || 'https://picsum.photos/200/200'} 
                      alt="Logo" 
                      className="w-10 h-10 rounded object-cover mx-auto"
                    />
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`px-2 py-1 rounded text-xs ${
                      org.status === 1 ? 'bg-green-100 text-green-700' : 
                      org.status === 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {org.status === 1 ? '已通过' : org.status === 0 ? '待审核' : '已拒绝'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {org.status !== 2 && (
                      <button 
                        onClick={() => openAuditDialog(org)}
                        className="bg-yellow-500 text-white px-2 py-1 rounded text-xs hover:bg-yellow-600 flex items-center gap-1 mx-auto"
                      >
                        <Search size={12} /> 审核
                      </button>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => handleEdit(org)}
                        className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600 flex items-center gap-1"
                      >
                        <Edit size={12} /> 编辑
                      </button>
                      <button 
                        onClick={() => handleDelete(org.organizationId)}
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
          disabled={orgList.length < size}
          onClick={() => setPage(p => p + 1)}
          className="px-3 py-1 border rounded text-sm disabled:opacity-50 hover:bg-gray-50"
        >
          下一页
        </button>
      </div>

      {/* Edit Dialog (Modal) */}
      {dialogVisible && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-[600px] p-6 animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6 border-b pb-2">
              <h3 className="text-lg font-bold text-gray-800">{dialogTitle}</h3>
              <button onClick={() => setDialogVisible(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-bold text-gray-700">组织名称</label>
                  <input 
                    value={currentOrg.name}
                    onChange={e => setCurrentOrg({...currentOrg, name: e.target.value})}
                    className="border rounded px-3 py-2 text-sm focus:border-blue-500 outline-none"
                    placeholder="请输入组织名称"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-bold text-gray-700">联系方式</label>
                  <input 
                    value={currentOrg.contactInfo}
                    onChange={e => setCurrentOrg({...currentOrg, contactInfo: e.target.value})}
                    className="border rounded px-3 py-2 text-sm focus:border-blue-500 outline-none"
                    placeholder="请输入联系方式"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-bold text-gray-700">组织状态</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input 
                      type="radio" 
                      name="status" 
                      checked={currentOrg.status === 1} 
                      onChange={() => setCurrentOrg({...currentOrg, status: 1})}
                    />
                    <span className="text-sm">通过</span>
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input 
                      type="radio" 
                      name="status" 
                      checked={currentOrg.status === 0} 
                      onChange={() => setCurrentOrg({...currentOrg, status: 0})}
                    />
                    <span className="text-sm">未通过</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-bold text-gray-700">头像</label>
                <div 
                  className="w-20 h-20 border border-dashed rounded flex items-center justify-center cursor-pointer hover:border-blue-500 relative overflow-hidden"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {currentOrg.logoUrl ? (
                    <img src={currentOrg.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                  ) : (
                    <Plus className="text-gray-400" />
                  )}
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleFileUpload}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-bold text-gray-700">组织描述</label>
                <textarea 
                  value={currentOrg.description}
                  onChange={e => setCurrentOrg({...currentOrg, description: e.target.value})}
                  className="border rounded px-3 py-2 text-sm focus:border-blue-500 outline-none"
                  placeholder="请输入组织描述"
                  rows={4}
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

export default Organization
