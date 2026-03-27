import { useState, useEffect } from 'react';
import { 
  queryAllApi, 
  addApi, 
  updateApi, 
  deleteApi 
} from '@/api/role';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Role {
  roleId: string;
  roleName: string;
  description: string;
}

export default function RoleManagement() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('新增角色');
  const [formData, setFormData] = useState({
    roleId: '',
    roleName: '',
    description: ''
  });

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const res = await queryAllApi();
      if (res.code === 200) {
        setRoles(res.data || []);
      } else {
        toast.error(res.msg || '获取角色列表失败');
      }
    } catch (error) {
      console.error('Fetch error:', error);
      toast.error('获取数据失败');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setModalTitle('新增角色');
    setFormData({ roleId: '', roleName: '', description: '' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (role: Role) => {
    setModalTitle('编辑角色');
    setFormData({
      roleId: role.roleId,
      roleName: role.roleName,
      description: role.description
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!formData.roleName || formData.roleName.length < 2 || formData.roleName.length > 10) {
      toast.error('角色名称长度需在2到10个字符之间');
      return;
    }
    if (!formData.description || formData.description.length < 10) {
      toast.error('角色描述不可少于10字');
      return;
    }

    try {
      const data = {
        roleName: formData.roleName,
        description: formData.description
      };

      let res;
      if (formData.roleId) {
        res = await updateApi({ ...data, roleId: formData.roleId });
      } else {
        res = await addApi(data);
      }

      if (res.code === 200) {
        toast.success('保存成功');
        setIsModalOpen(false);
        fetchRoles();
      } else {
        toast.error(res.msg || '保存失败');
      }
    } catch (error) {
      console.error(error);
      toast.error('保存异常');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('确定删除该角色吗？')) return;

    try {
      const res = await deleteApi(id);
      if (res.code === 200) {
        toast.success('删除成功');
        fetchRoles();
      } else {
        toast.error(res.msg || '删除失败');
      }
    } catch (error) {
      toast.error('删除异常');
    }
  };

  return (
    <div className="p-6 bg-white/60 rounded-lg shadow-sm">
      <h1 className="text-xl font-medium text-gray-700 mb-6">角色管理</h1>

      <div className="flex justify-end mb-6">
        <button 
          onClick={handleOpenAdd}
          className="flex items-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          <Plus size={16} className="mr-2" />
          新增角色
        </button>
      </div>

      <div className="overflow-x-auto bg-white/50 rounded-lg border border-gray-200">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50/50">
            <tr>
              <th className="px-6 py-3 border-b text-center">角色ID</th>
              <th className="px-6 py-3 border-b text-center">角色名称</th>
              <th className="px-6 py-3 border-b">角色描述</th>
              <th className="px-6 py-3 border-b text-center">操作</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-center">加载中...</td>
              </tr>
            ) : roles.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-center">暂无数据</td>
              </tr>
            ) : (
              roles.map((role) => (
                <tr key={role.roleId} className="bg-white/30 border-b hover:bg-white/50">
                  <td className="px-6 py-4 text-center">{role.roleId}</td>
                  <td className="px-6 py-4 text-center">{role.roleName}</td>
                  <td className="px-6 py-4">{role.description}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => handleOpenEdit(role)}
                        className="flex items-center px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                      >
                        <Edit2 size={12} className="mr-1" /> 编辑
                      </button>
                      <button 
                        onClick={() => handleDelete(role.roleId)}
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
          <div className="bg-white rounded-lg p-6 w-[500px]">
            <h2 className="text-lg font-medium mb-4">{modalTitle}</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">角色名称</label>
                <input 
                  type="text" 
                  value={formData.roleName}
                  onChange={e => setFormData({...formData, roleName: e.target.value})}
                  className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                  placeholder="请输入角色名称"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">角色描述</label>
                <textarea 
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
                  rows={4}
                  placeholder="请输入角色描述（至少10个字）"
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
