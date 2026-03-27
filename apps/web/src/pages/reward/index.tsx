import { useState, useEffect, useRef } from 'react';
import { 
  queryAllRewardsApi, 
  queryInfoApi, 
  addApi, 
  updateApi, 
  deleteApi, 
  uploadApi 
} from '@/api/reward';
import { Search, Plus, Edit2, Trash2, Upload } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Reward {
  rewardItemId: string;
  itemName: string;
  pointsRequired: number | string;
  stock: number | string;
  imageUrl: string;
  description: string;
  createTime: string;
  [key: string]: any;
}

export default function RewardManagement() {
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchId, setSearchId] = useState('');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('新增奖品');
  const [formData, setFormData] = useState<Reward>({
    rewardItemId: '',
    itemName: '',
    pointsRequired: '',
    stock: '',
    imageUrl: '',
    description: '',
    createTime: ''
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchRewards();
  }, []);

  const fetchRewards = async () => {
    setLoading(true);
    try {
      if (searchId) {
        const res = await queryInfoApi(searchId);
        if (res.code === 200) {
          setRewards(res.data ? [res.data] : []);
        } else {
          toast.error(res.msg || '未找到对应奖品');
          setRewards([]);
        }
      } else {
        // API expects a post body, even empty
        const res = await queryAllRewardsApi({});
        if (res.code === 200) {
          setRewards(res.data || []);
        } else {
          toast.error(res.msg || '获取奖品列表失败');
        }
      }
    } catch (error) {
      console.error('Fetch error:', error);
      toast.error('获取数据失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchRewards();
  };

  const handleClear = () => {
    setSearchId('');
    // Manual fetch
    setLoading(true);
    queryAllRewardsApi({}).then(res => {
        if (res.code === 200) {
            setRewards(res.data || []);
        }
        setLoading(false);
    });
  };

  const handleOpenAdd = () => {
    setModalTitle('新增奖品');
    setFormData({
      rewardItemId: '',
      itemName: '',
      pointsRequired: '',
      stock: '',
      imageUrl: '',
      description: '',
      createTime: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = async (id: string) => {
    try {
      const res = await queryInfoApi(id);
      if (res.code === 200) {
        setFormData({
            ...res.data,
            rewardItemId: res.data.rewardItemId
        });
        setModalTitle('编辑奖品');
        setIsModalOpen(true);
      } else {
        toast.error('获取详情失败');
      }
    } catch (error) {
      toast.error('获取详情异常');
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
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
      const form = new FormData();
      form.append('file', file);
      const res = await uploadApi(form);
      
      if (res.code === 200) {
        setFormData(prev => ({ ...prev, imageUrl: res.data }));
        toast.success('上传成功');
      } else {
        toast.error(res.msg || '上传失败');
      }
    } catch (error) {
      toast.error('上传异常');
    }
  };

  const handleSubmit = async () => {
    if (!formData.itemName || formData.itemName.length < 2 || formData.itemName.length > 10) {
      toast.error('奖品名称长度需在2到10个字符之间');
      return;
    }

    try {
      let res;
      if (formData.rewardItemId) {
        res = await updateApi(formData);
      } else {
        res = await addApi(formData);
      }

      if (res.code === 200) {
        toast.success('保存成功');
        setIsModalOpen(false);
        fetchRewards();
      } else {
        toast.error(res.msg || '保存失败');
      }
    } catch (error) {
      console.error(error);
      toast.error('保存异常');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm(`确定删除ID为 ${id} 的奖品吗？`)) return;

    try {
      const res = await deleteApi(id);
      if (res.code === 200) {
        toast.success('已删除奖品');
        fetchRewards();
      } else {
        toast.error(res.msg || '删除失败');
      }
    } catch (error) {
      toast.error('删除异常');
    }
  };

  return (
    <div className="p-6 bg-white/60 rounded-lg shadow-sm">
      <h1 className="text-xl font-medium text-gray-700 mb-6">积分奖品管理</h1>

      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <input 
            type="text" 
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="请输入奖品ID"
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
            显示全部
          </button>
        </div>
        
        <button 
          onClick={handleOpenAdd}
          className="flex items-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          <Plus size={16} className="mr-2" />
          新增奖品
        </button>
      </div>

      <div className="overflow-x-auto bg-white/50 rounded-lg border border-gray-200">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50/50">
            <tr>
              <th className="px-6 py-3 border-b">奖品ID</th>
              <th className="px-6 py-3 border-b">奖品名称</th>
              <th className="px-6 py-3 border-b">所需积分</th>
              <th className="px-6 py-3 border-b">库存</th>
              <th className="px-6 py-3 border-b text-center">实物图</th>
              <th className="px-6 py-3 border-b">创建时间</th>
              <th className="px-6 py-3 border-b text-center">操作</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center">加载中...</td>
              </tr>
            ) : rewards.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center">暂无数据</td>
              </tr>
            ) : (
              rewards.map((reward) => (
                <tr key={reward.rewardItemId} className="bg-white/30 border-b hover:bg-white/50">
                  <td className="px-6 py-4">{reward.rewardItemId}</td>
                  <td className="px-6 py-4">{reward.itemName}</td>
                  <td className="px-6 py-4">{reward.pointsRequired}</td>
                  <td className="px-6 py-4">{reward.stock}</td>
                  <td className="px-6 py-4 text-center">
                    <img 
                      src={reward.imageUrl || 'https://picsum.photos/100/100'} 
                      alt={reward.itemName} 
                      className="w-16 h-16 object-cover rounded mx-auto hover:scale-110 transition-transform cursor-pointer"
                    />
                  </td>
                  <td className="px-6 py-4">{reward.createTime ? new Date(reward.createTime).toLocaleString() : '-'}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => handleOpenEdit(reward.rewardItemId)}
                        className="flex items-center px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                      >
                        <Edit2 size={12} className="mr-1" /> 编辑
                      </button>
                      <button 
                        onClick={() => handleDelete(reward.rewardItemId)}
                        className="flex items-center px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700"
                      >
                        <Trash2 size={12} className="mr-1" /> 删除
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[700px] max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-medium mb-4">{modalTitle}</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">奖品名称</label>
                  <input 
                    type="text" 
                    value={formData.itemName}
                    onChange={e => setFormData({...formData, itemName: e.target.value})}
                    className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                    placeholder="请输入奖品名称"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">所需积分</label>
                  <input 
                    type="number" 
                    value={formData.pointsRequired}
                    onChange={e => setFormData({...formData, pointsRequired: e.target.value})}
                    className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                    placeholder="奖品所需积分"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">库存</label>
                  <input 
                    type="number" 
                    value={formData.stock}
                    onChange={e => setFormData({...formData, stock: e.target.value})}
                    className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                    placeholder="奖品库存"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">上架时间</label>
                  <input 
                    type="datetime-local" 
                    value={formData.createTime}
                    onChange={e => setFormData({...formData, createTime: e.target.value})}
                    className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                    placeholder="奖品上架时间"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">奖品实物图</label>
                <div 
                  className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 flex flex-col items-center justify-center h-40"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {formData.imageUrl ? (
                    <img src={formData.imageUrl} alt="Reward" className="max-h-full max-w-full object-contain" />
                  ) : (
                    <>
                      <Upload className="text-gray-400 mb-2" size={32} />
                      <span className="text-gray-400 text-sm">点击上传</span>
                    </>
                  )}
                  <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      onChange={handleFileUpload} 
                      accept="image/jpeg,image/png,image/gif"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">奖品描述</label>
                <textarea 
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="奖品描述"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
              >
                取消
              </button>
              <button 
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
