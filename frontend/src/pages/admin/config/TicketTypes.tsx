import { useState } from 'react';
import { ProTable, ProCard, ModalForm, ProFormText, ProFormSelect, PageContainer } from '@ant-design/pro-components';
import { Button, message } from 'antd';
import { DeleteOutlined, EditOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons';

interface TicketType {
  id: string;
  name: string;
  parentId: string | null;
  level: number;
  isActive: boolean;
  sortOrder: number;
  defaultPriority?: string;
}

const mockTicketTypes: TicketType[] = [
  {
    id: '1',
    name: '系统错误',
    parentId: null,
    level: 1,
    isActive: true,
    sortOrder: 1,
    defaultPriority: 'high'
  },
  {
    id: '2',
    name: '功能异常',
    parentId: null,
    level: 1,
    isActive: true,
    sortOrder: 2,
    defaultPriority: 'high'
  },
  {
    id: '3',
    name: '性能问题',
    parentId: null,
    level: 1,
    isActive: true,
    sortOrder: 3,
    defaultPriority: 'normal'
  },
  {
    id: '4',
    name: '页面加载过慢',
    parentId: '3',
    level: 2,
    isActive: true,
    sortOrder: 1,
    defaultPriority: 'high'
  },
  {
    id: '5',
    name: '点击按钮无响应',
    parentId: '2',
    level: 2,
    isActive: true,
    sortOrder: 1,
    defaultPriority: 'high'
  },
  {
    id: '6',
    name: '提交费用报错',
    parentId: '2',
    level: 2,
    isActive: true,
    sortOrder: 2,
    defaultPriority: 'urgent'
  }
];

const priorityOptions = [
  { value: 'normal', label: '普通' },
  { value: 'high', label: '高' },
  { value: 'urgent', label: '紧急' }
];

const TicketTypes: React.FC = () => {
  const [ticketTypes, setTicketTypes] = useState<TicketType[]>(mockTicketTypes);

  const handleAdd = async (values: any) => {
    const newId = (ticketTypes.length + 1).toString();
    const newLevel = values.parentId ? ticketTypes.find(t => t.id === values.parentId)?.level! + 1 : 1;
    const newTicketType: TicketType = {
      id: newId,
      name: values.name,
      parentId: values.parentId || null,
      level: newLevel,
      isActive: true,
      sortOrder: ticketTypes.filter(t => t.parentId === values.parentId || (t.parentId === null && !values.parentId)).length + 1,
      defaultPriority: values.defaultPriority
    };
    setTicketTypes([...ticketTypes, newTicketType]);
    message.success('添加成功');
    return true;
  };

  const handleEdit = async (values: any, record: TicketType) => {
    const updatedTicketTypes = ticketTypes.map(t => {
      if (t.id === record.id) {
        return {
          ...t,
          name: values.name,
          parentId: values.parentId || null,
          level: values.parentId ? ticketTypes.find(tt => tt.id === values.parentId)?.level! + 1 : 1,
          defaultPriority: values.defaultPriority
        };
      }
      return t;
    });
    setTicketTypes(updatedTicketTypes);
    message.success('编辑成功');
    return true;
  };

  const handleDelete = (record: TicketType) => {
    const updatedTicketTypes = ticketTypes.filter(t => t.id !== record.id && t.parentId !== record.id);
    setTicketTypes(updatedTicketTypes);
    message.success('删除成功');
  };

  const handleToggleActive = (record: TicketType) => {
    const updatedTicketTypes = ticketTypes.map(t => {
      if (t.id === record.id) {
        return {
          ...t,
          isActive: !t.isActive
        };
      }
      return t;
    });
    setTicketTypes(updatedTicketTypes);
    message.success(`已${record.isActive ? '停用' : '启用'}该问题类型`);
  };

  const columns = [
    {
      title: '名称',
      dataIndex: 'name',
      render: (_: any, record: TicketType) => {
        const indent = (record.level - 1) * 20;
        return (
          <div style={{ paddingLeft: indent }}>
            {record.name}
          </div>
        );
      }
    },
    {
      title: '层级',
      dataIndex: 'level',
      valueType: 'select',
      valueEnum: {
        1: { text: '一级' },
        2: { text: '二级' },
        3: { text: '三级' }
      }
    },
    {
      title: '父级类型',
      dataIndex: 'parentId',
      render: (_: any, record: TicketType) => {
        if (!record.parentId) return '无';
        const parent = ticketTypes.find(t => t.id === record.parentId);
        return parent ? parent.name : '未知';
      }
    },
    {
      title: '默认优先级',
      dataIndex: 'defaultPriority',
      valueType: 'select',
      valueEnum: {
        normal: { text: '普通' },
        high: { text: '高' },
        urgent: { text: '紧急' }
      }
    },
    {
      title: '状态',
      dataIndex: 'isActive',
      render: (_: any, record: TicketType) => {
        return record.isActive ? (
          <CheckOutlined style={{ color: 'green' }} />
        ) : (
          <CloseOutlined style={{ color: 'red' }} />
        );
      }
    },
    {
      title: '排序',
      dataIndex: 'sortOrder',
      valueType: 'number'
    },
    {
      title: '操作',
      valueType: 'option',
      render: (_: any, record: TicketType) => {
        return (
          <>
            <ModalForm
              title="编辑问题类型"
              trigger={<EditOutlined style={{ marginRight: 8 }} />}
              layout="vertical"
              initialValues={{
                name: record.name,
                parentId: record.parentId,
                defaultPriority: record.defaultPriority
              }}
              onFinish={(values) => handleEdit(values, record)}
            >
              <ProFormText
                name="name"
                label="名称"
                rules={[{ required: true, message: '请输入问题类型名称' }]}
              />
              <ProFormSelect
                name="parentId"
                label="父级类型"
                options={[
                  { value: '', label: '无' },
                  ...ticketTypes.filter(t => t.level < 3).map(t => ({
                    value: t.id,
                    label: t.name
                  }))
                ]}
                placeholder="选择父级类型"
              />
              <ProFormSelect
                name="defaultPriority"
                label="默认优先级"
                options={priorityOptions}
                placeholder="选择默认优先级"
              />
            </ModalForm>
            <Button
              type="link"
              danger
              icon={<DeleteOutlined />}
              onClick={() => handleDelete(record)}
            >
              删除
            </Button>
            <Button
              type="link"
              icon={record.isActive ? <CloseOutlined /> : <CheckOutlined />}
              onClick={() => handleToggleActive(record)}
            >
              {record.isActive ? '停用' : '启用'}
            </Button>
          </>
        );
      }
    }
  ];

  return (
    <PageContainer>
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px'
        }}
      >
        <ProCard title="问题类型配置" bordered>
          <ProCard extra={
            <ModalForm
              title="添加问题类型"
              trigger={<Button type="primary">添加问题类型</Button>}
              layout="vertical"
              onFinish={handleAdd}
            >
              <ProFormText
                name="name"
                label="名称"
                rules={[{ required: true, message: '请输入问题类型名称' }]}
              />
              <ProFormSelect
                name="parentId"
                label="父级类型"
                options={[
                  { value: '', label: '无' },
                  ...ticketTypes.filter(t => t.level < 3).map(t => ({
                    value: t.id,
                    label: t.name
                  }))
                ]}
                placeholder="选择父级类型"
              />
              <ProFormSelect
                name="defaultPriority"
                label="默认优先级"
                options={priorityOptions}
                placeholder="选择默认优先级"
              />
            </ModalForm>
          }>
            <ProTable
              columns={columns}
              request={async () => {
                return {
                  data: mockTicketTypes,
                  success: true,
                  total: mockTicketTypes.length
                };
              }}
              rowKey="id"
              pagination={false}
            />
          </ProCard>
        </ProCard>
      </div>
    </PageContainer>
  );
};

export default TicketTypes;