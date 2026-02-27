import { useState } from 'react';
import { ProTable, ProCard, ModalForm, ProFormText, ProFormSwitch, PageContainer } from '@ant-design/pro-components';
import { Button, message } from 'antd';
import { DeleteOutlined, EditOutlined, CheckOutlined, CloseOutlined, StarOutlined, StarFilled } from '@ant-design/icons';

interface Tag {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  isCommon: boolean;
  sortOrder: number;
}

const mockTags: Tag[] = [
  {
    id: '1',
    name: '页面加载慢',
    description: '系统页面加载速度过慢',
    isActive: true,
    isCommon: true,
    sortOrder: 1
  },
  {
    id: '2',
    name: '按钮无响应',
    description: '点击按钮后系统无响应',
    isActive: true,
    isCommon: true,
    sortOrder: 2
  },
  {
    id: '3',
    name: '数据错误',
    description: '系统显示的数据不正确',
    isActive: true,
    isCommon: true,
    sortOrder: 3
  },
  {
    id: '4',
    name: '登录失败',
    description: '用户无法登录系统',
    isActive: true,
    isCommon: false,
    sortOrder: 4
  },
  {
    id: '5',
    name: '权限不足',
    description: '用户权限不足，无法执行操作',
    isActive: true,
    isCommon: false,
    sortOrder: 5
  }
];

const Tags: React.FC = () => {
  const [tags, setTags] = useState<Tag[]>(mockTags);

  const handleAdd = async (values: any) => {
    const newId = (tags.length + 1).toString();
    const newTag: Tag = {
      id: newId,
      name: values.name,
      description: values.description,
      isActive: true,
      isCommon: values.isCommon || false,
      sortOrder: tags.length + 1
    };
    setTags([...tags, newTag]);
    message.success('添加成功');
    return true;
  };

  const handleEdit = async (values: any, record: Tag) => {
    const updatedTags = tags.map(t => {
      if (t.id === record.id) {
        return {
          ...t,
          name: values.name,
          description: values.description,
          isCommon: values.isCommon || false
        };
      }
      return t;
    });
    setTags(updatedTags);
    message.success('编辑成功');
    return true;
  };

  const handleDelete = (record: Tag) => {
    const updatedTags = tags.filter(t => t.id !== record.id);
    setTags(updatedTags);
    message.success('删除成功');
  };

  const handleToggleActive = (record: Tag) => {
    const updatedTags = tags.map(t => {
      if (t.id === record.id) {
        return {
          ...t,
          isActive: !t.isActive
        };
      }
      return t;
    });
    setTags(updatedTags);
    message.success(`已${record.isActive ? '停用' : '启用'}该标签`);
  };

  const handleToggleCommon = (record: Tag) => {
    const updatedTags = tags.map(t => {
      if (t.id === record.id) {
        return {
          ...t,
          isCommon: !t.isCommon
        };
      }
      return t;
    });
    setTags(updatedTags);
    message.success(`已${record.isCommon ? '取消' : '设置为'}常用标签`);
  };

  const columns = [
    {
      title: '名称',
      dataIndex: 'name'
    },
    {
      title: '描述',
      dataIndex: 'description'
    },
    {
      title: '状态',
      dataIndex: 'isActive',
      render: (_: any, record: Tag) => {
        return record.isActive ? (
          <CheckOutlined style={{ color: 'green' }} />
        ) : (
          <CloseOutlined style={{ color: 'red' }} />
        );
      }
    },
    {
      title: '常用标签',
      dataIndex: 'isCommon',
      render: (_: any, record: Tag) => {
        return record.isCommon ? (
          <StarFilled style={{ color: 'orange' }} />
        ) : (
          <StarOutlined />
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
      render: (_: any, record: Tag) => {
        return (
          <>
            <ModalForm
              title="编辑标签"
              trigger={<EditOutlined style={{ marginRight: 8 }} />}
              layout="vertical"
              initialValues={{
                name: record.name,
                description: record.description,
                isCommon: record.isCommon
              }}
              onFinish={(values) => handleEdit(values, record)}
            >
              <ProFormText
                name="name"
                label="名称"
                rules={[{ required: true, message: '请输入标签名称' }]}
              />
              <ProFormText
                name="description"
                label="描述"
                rules={[{ required: true, message: '请输入标签描述' }]}
              />
              <ProFormSwitch
                name="isCommon"
                label="设为常用标签"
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
            <Button
              type="link"
              icon={record.isCommon ? <StarFilled /> : <StarOutlined />}
              onClick={() => handleToggleCommon(record)}
            >
              {record.isCommon ? '取消常用' : '设为常用'}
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
        <ProCard title="标签管理" bordered>
          <ProCard extra={
            <ModalForm
              title="添加标签"
              trigger={<Button type="primary">添加标签</Button>}
              layout="vertical"
              onFinish={handleAdd}
            >
              <ProFormText
                name="name"
                label="名称"
                rules={[{ required: true, message: '请输入标签名称' }]}
              />
              <ProFormText
                name="description"
                label="描述"
                rules={[{ required: true, message: '请输入标签描述' }]}
              />
              <ProFormSwitch
                name="isCommon"
                label="设为常用标签"
              />
            </ModalForm>
          }>
            <ProTable
              columns={columns}
              request={async () => {
                return {
                  data: mockTags,
                  success: true,
                  total: mockTags.length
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

export default Tags;