import { useState, useEffect, useRef } from 'react';
import { 
  queryPageApi, 
  queryInfoApi, 
  updateApi, 
  addVolunteerApi, 
  uploadApi, 
  auditVolunteerApi 
} from '@/api/volunt';
import { Search, Plus, Edit2, ZoomIn, Eye, X, Upload } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Volunteer {
  userId: string;
  realName: string;
  idCard: string;
  address: string;
  skills: string;
  interests?: string;
  status: string | number;
  volunteerAuthId?: string;
  idCardFrontUrl?: string;
  idCardBackUrl?: string;
  reason?: string;
}

const AuditStatus = {
  PENDING: 0,
  APPROVED: 1,
  REJECTED: 2
};

export default function VolunteerManagement() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [keyword, setKeyword] = useState('');

  // Modals
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  
  const [modalTitle, setModalTitle] = useState('新增志愿者');
  const [currentVolunteer, setCurrentVolunteer] = useState<Volunteer>({
    userId: '',
    address: '',
    skills: '',
    interests: '',
    realName: '',
    idCard: '',
    idCardFrontUrl: '',
    idCardBackUrl: '',
    status: AuditStatus.PENDING,
    volunteerAuthId: ''
  });

  const [auditForm, setAuditForm] = useState({
    userId: '',
    volunteerAuthId: '',
    status: '1',
    reason: '',
    notify: true
  });

  // File Inputs Refs
  const frontInputRef = useRef<HTMLInputElement>(null);
  const backInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchData();
  }, [page, size]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = {
        page: page,
        size: size,
        keyword: keyword.trim()
      };
      const res = await queryPageApi(params);
      if (res.code === 200) {
        setVolunteers(res.data.records.map((item: any) => ({
          ...item,
          volunteerAuthId: item.volunteerAuthId || item.userId || item.id || '无ID'
        })) || []);
        setTotal(res.data.total || 0);
      } else {
        toast.error(res.msg || '查询失败');
      }
    } catch (error) {
      toast.error('网络请求失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setPage(1);
    fetchData();
  };

  const handleClear = () => {
    setKeyword('');
    setPage(1);
    // Manual fetch with empty keyword
    setLoading(true);
    queryPageApi({ page: 1, size: size, keyword: '' }).then(res => {
        if (res.code === 200) {
            setVolunteers(res.data.records.map((item: any) => ({
                ...item,
                volunteerAuthId: item.volunteerAuthId || item.userId || item.id || '无ID'
              })) || []);
              setTotal(res.data.total || 0);
        }
        setLoading(false);
    });
  };

  const handleAdd = () => {
    setModalTitle('新增志愿者');
    setCurrentVolunteer({
      userId: '',
      address: '',
      skills: '',
      interests: '',
      realName: '',
      idCard: '',
      idCardFrontUrl: '',
      idCardBackUrl: '',
      status: AuditStatus.PENDING,
      volunteerAuthId: ''
    });
    setIsEditModalOpen(true);
  };

  const handleEdit = async (userId: string) => {
    try {
      const res = await queryInfoApi(userId);
      if (res.code === 200) {
        setCurrentVolunteer({
          ...res.data,
          status: res.data.status || AuditStatus.PENDING,
          volunteerAuthId: res.data.volunteerAuthId || '',
          reason: res.data.reason || ''
        });
        setModalTitle('编辑志愿者');
        setIsEditModalOpen(true);
      } else {
        toast.error(res.msg || '获取信息失败');
      }
    } catch (error) {
      toast.error('获取信息失败');
    }
  };

  const handleViewDetail = async (userId: string) => {
    try {
      const res = await queryInfoApi(userId);
      if (res.code === 200) {
        setCurrentVolunteer({
          ...res.data,
          status: parseInt(res.data.status)
        });
        setIsDetailModalOpen(true);
      } else {
        toast.error(res.msg || '获取信息失败');
      }
    } catch (error) {
      toast.error('获取信息失败');
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>, type: 'front' | 'back') => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('只能上传JPG/PNG/GIF格式的图片!');
      return;
    }
    if (file.size / 1024 / 1024 > 10) {
      toast.error('图片大小不能超过10MB!');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await uploadApi(formData);
      
      if (res.code === 200) {
        if (type === 'front') {
          setCurrentVolunteer(prev => ({ ...prev, idCardFrontUrl: res.data }));
        } else {
          setCurrentVolunteer(prev => ({ ...prev, idCardBackUrl: res.data }));
        }
        toast.success('上传成功');
      } else {
        toast.error(res.msg || '上传失败');
      }
    } catch (error) {
      toast.error('上传异常');
    }
  };

  const handleSave = async () => {
    // Validation
    if (!currentVolunteer.realName || currentVolunteer.realName.length < 2 || currentVolunteer.realName.length > 20) {
        toast.error('用户名长度应在2到20个字符之间');
        return;
    }
    if (!currentVolunteer.idCard || !/^\d{17}[\dXx]$/.test(currentVolunteer.idCard)) {
        toast.error('请输入有效的18位身份证号');
        return;
    }
    if (!currentVolunteer.skills || currentVolunteer.skills.length < 10) {
        toast.error('技能特长最少十个字');
        return;
    }

    try {
      let submitData = {
        userId: currentVolunteer.userId || null,
        skills: currentVolunteer.skills,
        interests: currentVolunteer.interests,
        realName: currentVolunteer.realName,
        idCard: currentVolunteer.idCard,
        address: currentVolunteer.address,
        idCardFrontUrl: currentVolunteer.idCardFrontUrl,
        idCardBackUrl: currentVolunteer.idCardBackUrl,
        volunteerAuthId: currentVolunteer.volunteerAuthId || null
      };

      let res;
      if (currentVolunteer.userId) {
        res = await updateApi(submitData);
      } else {
        res = await addVolunteerApi(submitData);
      }

      if (res.code === 200) {
        toast.success(currentVolunteer.userId ? '修改成功' : '新增成功');
        setIsEditModalOpen(false);
        fetchData();
      } else {
        toast.error(res.msg || '操作失败');
      }
    } catch (error) {
      toast.error('操作异常');
    }
  };

  const handleOpenAudit = (row: Volunteer) => {
    if (!row.userId) {
      toast.error('该志愿者没有用户ID，无法审核');
      return;
    }
    setAuditForm({
      userId: row.userId,
      volunteerAuthId: row.userId,
      status: '1',
      reason: '',
      notify: true
    });
    setIsAuditModalOpen(true);
  };

  const handleSubmitAudit = async () => {
    if (auditForm.status === '2' && !auditForm.reason) {
        toast.error('拒绝时必须填写原因');
        return;
    }

    try {
        const requestData = {
            userId: auditForm.userId,
            volunteerAuthId: auditForm.volunteerAuthId,
            status: auditForm.status,
            reason: auditForm.reason || '',
            statusText: auditForm.status === '1' ? '通过' : '拒绝',
            senderType: 1,
            senderId: 2,
            senderName: '系统通知',
            content: `您的志愿者认证已${auditForm.status === '1' ? '通过' : '拒绝'}审核。`,
            notify: auditForm.notify
        };

        const res = await auditVolunteerApi(requestData);
        if (res.code === 200) {
            toast.success('审核成功');
            setIsAuditModalOpen(false);
            fetchData();
        } else {
            toast.error(res.msg || '审核失败');
        }
    } catch (error) {
        toast.error('审核请求失败');
    }
  };

  const getStatusTag = (status: string | number) => {
    const s = String(status);
    if (s === '1') return <span className="px-2 py-1 rounded bg-green-100 text-green-800 text-xs">已通过</span>;
    if (s === '2') return <span className="px-2 py-1 rounded bg-red-100 text-red-800 text-xs">已拒绝</span>;
    return <span className="px-2 py-1 rounded bg-yellow-100 text-yellow-800 text-xs">待审核</span>;
  };

  return (
    <div className="p-6 bg-white/60 rounded-lg shadow-sm">
      <h1 className="text-xl font-medium text-gray-700 mb-6">志愿者管理</h1>

      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <input 
            type="text" 
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="请输入关键词（姓名、ID等）"
            className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
          />
          <button 
            onClick={handleSearch}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            查询
          </button>
          <button 
            onClick={handleClear}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
          >
            清空
          </button>
        </div>
        
        <button 
          onClick={handleAdd}
          className="flex items-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          <Plus size={16} className="mr-2" />
          新增志愿者
        </button>
      </div>

      <div className="overflow-x-auto bg-white/50 rounded-lg border border-gray-200">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50/50">
            <tr>
              <th className="px-6 py-3 border-b text-center">用户ID</th>
              <th className="px-6 py-3 border-b text-center">真实姓名</th>
              <th className="px-6 py-3 border-b text-center">身份证号</th>
              <th className="px-6 py-3 border-b text-center">联系地址</th>
              <th className="px-6 py-3 border-b text-center">技能特长</th>
              <th className="px-6 py-3 border-b text-center">审核状态</th>
              <th className="px-6 py-3 border-b text-center">操作</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center">加载中...</td>
              </tr>
            ) : volunteers.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center">暂无数据</td>
              </tr>
            ) : (
              volunteers.map((vol) => (
                <tr key={vol.userId} className="bg-white/30 border-b hover:bg-white/50">
                  <td className="px-6 py-4 text-center">{vol.userId}</td>
                  <td className="px-6 py-4 text-center">{vol.realName}</td>
                  <td className="px-6 py-4 text-center">
                    {vol.idCard ? `${vol.idCard.substring(0, 3)}************${vol.idCard.slice(-4)}` : ''}
                  </td>
                  <td className="px-6 py-4 text-center">{vol.address}</td>
                  <td className="px-6 py-4 max-w-xs truncate text-center" title={vol.skills}>{vol.skills}</td>
                  <td className="px-6 py-4 text-center">{getStatusTag(vol.status)}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => handleEdit(vol.userId)}
                        className="flex items-center px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                      >
                        <Edit2 size={12} className="mr-1" /> 编辑
                      </button>
                      <button 
                        onClick={() => handleOpenAudit(vol)}
                        className={`flex items-center px-2 py-1 text-white text-xs rounded ${
                            String(vol.status) === '0' && vol.userId 
                            ? 'bg-orange-500 hover:bg-orange-600' 
                            : 'bg-gray-300 cursor-not-allowed hidden' // Hide if not pending or use disabled
                        }`}
                        disabled={String(vol.status) !== '0'}
                      >
                        <ZoomIn size={12} className="mr-1" /> 审核
                      </button>
                      <button 
                        onClick={() => handleViewDetail(vol.userId)}
                        className="flex items-center px-2 py-1 bg-gray-500 text-white text-xs rounded hover:bg-gray-600"
                      >
                        <Eye size={12} className="mr-1" /> 详情
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mt-4 gap-2">
        <button 
          onClick={() => setPage(prev => Math.max(1, prev - 1))}
          disabled={page === 1}
          className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50"
        >
          上一页
        </button>
        <span className="px-3 py-1 text-gray-600">
          第 {page} 页
        </span>
        <button 
          onClick={() => setPage(prev => prev + 1)}
          disabled={volunteers.length < size}
          className="px-3 py-1 border rounded hover:bg-gray-50 disabled:opacity-50"
        >
          下一页
        </button>
      </div>

      {/* Edit/Add Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[700px] max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-medium mb-4">{modalTitle}</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">用户ID</label>
                  <input 
                    type="text" 
                    value={currentVolunteer.userId}
                    onChange={e => setCurrentVolunteer({...currentVolunteer, userId: e.target.value})}
                    className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入用户ID"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">联系地址</label>
                  <input 
                    type="text" 
                    value={currentVolunteer.address}
                    onChange={e => setCurrentVolunteer({...currentVolunteer, address: e.target.value})}
                    className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入联系地址"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">技能特长</label>
                <textarea 
                  value={currentVolunteer.skills}
                  onChange={e => setCurrentVolunteer({...currentVolunteer, skills: e.target.value})}
                  className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                  rows={2}
                  placeholder="志愿者技能特长"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">兴趣领域</label>
                <textarea 
                  value={currentVolunteer.interests}
                  onChange={e => setCurrentVolunteer({...currentVolunteer, interests: e.target.value})}
                  className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                  rows={2}
                  placeholder="志愿者兴趣领域"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">真实姓名</label>
                  <input 
                    type="text" 
                    value={currentVolunteer.realName}
                    onChange={e => setCurrentVolunteer({...currentVolunteer, realName: e.target.value})}
                    className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入真实姓名"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">身份证号</label>
                  <input 
                    type="text" 
                    value={currentVolunteer.idCard}
                    onChange={e => setCurrentVolunteer({...currentVolunteer, idCard: e.target.value})}
                    className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入身份证号"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">身份证正面照</label>
                  <div 
                    className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 flex flex-col items-center justify-center h-32"
                    onClick={() => frontInputRef.current?.click()}
                  >
                    {currentVolunteer.idCardFrontUrl ? (
                      <img src={currentVolunteer.idCardFrontUrl} alt="Front" className="max-h-full max-w-full object-contain" />
                    ) : (
                      <>
                        <Upload className="text-gray-400 mb-2" />
                        <span className="text-gray-400 text-xs">点击上传</span>
                      </>
                    )}
                    <input 
                        type="file" 
                        ref={frontInputRef} 
                        className="hidden" 
                        onChange={(e) => handleFileUpload(e, 'front')} 
                        accept="image/jpeg,image/png,image/gif"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">身份证背面照</label>
                  <div 
                    className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 flex flex-col items-center justify-center h-32"
                    onClick={() => backInputRef.current?.click()}
                  >
                    {currentVolunteer.idCardBackUrl ? (
                      <img src={currentVolunteer.idCardBackUrl} alt="Back" className="max-h-full max-w-full object-contain" />
                    ) : (
                      <>
                        <Upload className="text-gray-400 mb-2" />
                        <span className="text-gray-400 text-xs">点击上传</span>
                      </>
                    )}
                    <input 
                        type="file" 
                        ref={backInputRef} 
                        className="hidden" 
                        onChange={(e) => handleFileUpload(e, 'back')} 
                        accept="image/jpeg,image/png,image/gif"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
              >
                取消
              </button>
              <button 
                onClick={handleSave}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {isDetailModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[700px] max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-medium mb-4">志愿者详细信息</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500">用户ID</label>
                  <div className="text-sm p-2 bg-gray-50 rounded">{currentVolunteer.userId}</div>
                </div>
                <div>
                  <label className="block text-xs text-gray-500">联系地址</label>
                  <div className="text-sm p-2 bg-gray-50 rounded">{currentVolunteer.address}</div>
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-500">技能特长</label>
                <div className="text-sm p-2 bg-gray-50 rounded">{currentVolunteer.skills}</div>
              </div>

              <div>
                <label className="block text-xs text-gray-500">兴趣领域</label>
                <div className="text-sm p-2 bg-gray-50 rounded">{currentVolunteer.interests || '无'}</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500">真实姓名</label>
                  <div className="text-sm p-2 bg-gray-50 rounded">{currentVolunteer.realName}</div>
                </div>
                <div>
                  <label className="block text-xs text-gray-500">身份证号</label>
                  <div className="text-sm p-2 bg-gray-50 rounded">{currentVolunteer.idCard}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500">身份证正面照</label>
                  <div className="border border-gray-200 rounded p-2 h-32 flex items-center justify-center bg-gray-50">
                    {currentVolunteer.idCardFrontUrl ? (
                      <img src={currentVolunteer.idCardFrontUrl} alt="Front" className="max-h-full max-w-full object-contain" />
                    ) : (
                      <span className="text-gray-400">未上传</span>
                    )}
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-gray-500">身份证背面照</label>
                  <div className="border border-gray-200 rounded p-2 h-32 flex items-center justify-center bg-gray-50">
                    {currentVolunteer.idCardBackUrl ? (
                      <img src={currentVolunteer.idCardBackUrl} alt="Back" className="max-h-full max-w-full object-contain" />
                    ) : (
                      <span className="text-gray-400">未上传</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <button 
                onClick={() => setIsDetailModalOpen(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Audit Modal */}
      {isAuditModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[500px]">
            <h2 className="text-lg font-medium mb-4">审核志愿者身份</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">用户ID</label>
                <input type="text" value={auditForm.userId} disabled className="w-full px-3 py-2 border rounded bg-gray-100" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">认证ID</label>
                <input type="text" value={auditForm.volunteerAuthId} disabled className="w-full px-3 py-2 border rounded bg-gray-100" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">审核结果</label>
                <div className="flex gap-4">
                    <label className="flex items-center">
                        <input 
                            type="radio" 
                            name="status" 
                            value="1" 
                            checked={auditForm.status === '1'} 
                            onChange={e => setAuditForm({...auditForm, status: e.target.value})}
                            className="mr-2"
                        />
                        通过
                    </label>
                    <label className="flex items-center">
                        <input 
                            type="radio" 
                            name="status" 
                            value="2" 
                            checked={auditForm.status === '2'} 
                            onChange={e => setAuditForm({...auditForm, status: e.target.value})}
                            className="mr-2"
                        />
                        拒绝
                    </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">审核原因</label>
                <textarea 
                    value={auditForm.reason}
                    onChange={e => setAuditForm({...auditForm, reason: e.target.value})}
                    className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    placeholder="请输入审核原因（拒绝时必填）"
                />
              </div>
              <div className="flex items-center">
                <input 
                    type="checkbox" 
                    checked={auditForm.notify}
                    onChange={e => setAuditForm({...auditForm, notify: e.target.checked})}
                    className="mr-2"
                />
                <span className="text-sm text-gray-700">发送通知</span>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button 
                onClick={() => setIsAuditModalOpen(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
              >
                取消
              </button>
              <button 
                onClick={handleSubmitAudit}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                提交审核
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
