import React, { useState } from 'react';
import { ProTable, ProCard, ModalForm, ProForm, ProFormText, ProFormSelect, ProFormSwitch, PageContainer } from '@ant-design/pro-components';
import { Button, message, InputNumber } from 'antd';
import { DeleteOutlined, EditOutlined, CheckOutlined, CloseOutlined } from '@ant-design/icons';

interface Priority {
  id: string;
  name: string;
  color: string;
  isActive: boolean;
  sortOrder: number;
}

interface SlaConfig {
  id: string;
  priorityId: string;
  responseTime: number;
  resolutionTime: number;
  timeUnit: 'hour' | 'day';
  isWorkingDay: boolean;
}

const mockPriorities: Priority[] = [
  {
    id: '1',
    name: '普通',
    color: 'default',
    isActive: true,
    sortOrder: 1
  },
  {
    id: '2',
    name: '高',
    color: 'orange',
    isActive: true,
    sortOrder: 2
  },
  {
    id: '3',
    name: '紧急',
    color: 'red',
    isActive: true,
    sortOrder: 3
  }
];

const mockSlaConfigs: SlaConfig[] = [
  {
    id: '1',
    priorityId: '1',
    responseTime: 24,
    resolutionTime: 72,
    timeUnit: 'hour',
    isWorkingDay: false
  },
  {
    id: '2',
    priorityId: '2',
    responseTime: 8,
    resolutionTime: 24,
    timeUnit: 'hour',
    isWorkingDay: false
  },
  {
    id: '3',
    priorityId: '3',
    responseTime: 2,
    resolutionTime: 8,
    timeUnit: 'hour',
    isWorkingDay: false
  }
];

const colorOptions = [
  { value: 'default', label: '默认' },
  { value: 'blue', label: '蓝色' },
  { value: 'green', label: '绿色' },
  { value: 'orange', label: '橙色' },
  { value: 'red', label: '红色' }
];

const timeUnitOptions = [
  { value: 'hour', label: '小时' },
  { value: 'day', label: '天' }
];

const Sla: React.FC = () => {
  const [priorities, setPriorities] = useState<Priority[]>(mockPriorities);
  const [slaConfigs, setSlaConfigs] = useState<SlaConfig[]>(mockSlaConfigs);

  const handleAddPriority = async (values: any) => {
    const newId = (priorities.length + 1).toString();
    const newPriority: Priority = {
      id: newId,
      name: values.name,
      color: values.color,
      isActive: true,
      sortOrder: priorities.length + 1
    };
    setPriorities([...priorities, newPriority]);
    message.success('添加成功');
    return true;
  };

  const handleEditPriority = async (values: any, record: Priority) => {
    const updatedPriorities = priorities.map(p => {
      if (p.id === record.id) {
        return {
          ...p,
          name: values.name,
          color: values.color
        };
      }
      return p;
    });
    setPriorities(updatedPriorities);
    message.success('编辑成功');
    return true;
  };

  const handleDeletePriority = (record: Priority) => {
    const updatedPriorities = priorities.filter(p => p.id !== record.id);
    const updatedSlaConfigs = slaConfigs.filter(s => s.priorityId !== record.id);
    setPriorities(updatedPriorities);
    setSlaConfigs(updatedSlaConfigs);
    message.success('删除成功');
  };

  const handleTogglePriorityActive = (record: Priority) => {
    const updatedPriorities = priorities.map(p => {
      if (p.id === record.id) {
        return {
          ...p,
          isActive: !p.isActive
        };
      }
      return p;
    });
    setPriorities(updatedPriorities);
    message.success(`${record.isActive ? '停用' : '启用'}成功`);
  };

  const handleAddSlaConfig = async (values: any) => {
    const newId = (slaConfigs.length + 1).toString();
    const newSlaConfig: SlaConfig = {
      id: newId,
      priorityId: values.priorityId,
      responseTime: values.responseTime,
      resolutionTime: values.resolutionTime,
      timeUnit: values.timeUnit,
      isWorkingDay: values.isWorkingDay
    };
    setSlaConfigs([...slaConfigs, newSlaConfig]);
    message.success('添加成功');
    return true;
  };

  const handleEditSlaConfig = async (values: any, record: SlaConfig) => {
    const updatedSlaConfigs = slaConfigs.map(s => {
      if (s.id === record.id) {
        return {
          ...s,
          responseTime: values.responseTime,
          resolutionTime: values.resolutionTime,
          timeUnit: values.timeUnit,
          isWorkingDay: values.isWorkingDay
        };
      }
      return s;
    });
    setSlaConfigs(updatedSlaConfigs);
    message.success('编辑成功');
    return true;
  };

  const handleDeleteSlaConfig = (record: SlaConfig) => {
    const updatedSlaConfigs = slaConfigs.filter(s => s.id !== record.id);
    setSlaConfigs(updatedSlaConfigs);
    message.success('删除成功');
  };

  const priorityColumns = [
    {
      title: '名称',
      dataIndex: 'name'
    },
    {
      title: '颜色',
      dataIndex: 'color',
      render: (_: any, record: Priority) => {
        const colorMap: Record<string, string> = {
          default: '#d9d9d9',
          blue: '#1890ff',
          green: '#52c41a',
          orange: '#fa8c16',
          red: '#ff4d4f'
        };
        return (
          <div style={{ width: 20, height: 20, backgroundColor: colorMap[record.color], borderRadius: 2 }} />
        );
      }
    },
    {
      title: '状态',
      dataIndex: 'isActive',
      render: (_: any, record: Priority) => {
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
      render: (_: any, record: Priority) => (
        <>
          <ModalForm
            title="编辑优先级"
            trigger={<EditOutlined style={{ marginRight: 8 }} />}
            layout="vertical"
            initialValues={{
              name: record.name,
              color: record.color
            }}
            onFinish={(values) => handleEditPriority(values, record)}
          >
            <ProFormText
              name="name"
              label="名称"
              rules={[{ required: true, message: '请输入优先级名称' }]}
            />
            <ProFormSelect
              name="color"
              label="颜色"
              options={colorOptions}
              rules={[{ required: true, message: '请选择颜色' }]}
            />
          </ModalForm>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDeletePriority(record)}
          >
            删除
          </Button>
          <Button
            type="link"
            icon={record.isActive ? <CloseOutlined /> : <CheckOutlined />}
            onClick={() => handleTogglePriorityActive(record)}
          >
            {record.isActive ? '停用' : '启用'}
          </Button>
        </>
      )
    }
  ];

  const slaConfigColumns = [
    {
      title: '优先级',
      dataIndex: 'priorityId',
      render: (_: any, record: SlaConfig) => {
        const priority = priorities.find(p => p.id === record.priorityId);
        return priority ? priority.name : '未知';
      }
    },
    {
      title: '响应时限',
      dataIndex: 'responseTime',
      render: (_: any, record: SlaConfig) => {
        return `${record.responseTime} ${record.timeUnit === 'hour' ? '小时' : '天'}`;
      }
    },
    {
      title: '解决时限',
      dataIndex: 'resolutionTime',
      render: (_: any, record: SlaConfig) => {
        return `${record.resolutionTime} ${record.timeUnit === 'hour' ? '小时' : '天'}`;
      }
    },
    {
      title: '计算方式',
      dataIndex: 'isWorkingDay',
      render: (_: any, record: SlaConfig) => {
        return record.isWorkingDay ? '工作日' : '自然日';
      }
    },
    {
      title: '操作',
      valueType: 'option',
      render: (_: any, record: SlaConfig) => (
        <>
          <ModalForm
            title="编辑SLA配置"
            trigger={<EditOutlined style={{ marginRight: 8 }} />}
            layout="vertical"
            initialValues={{
              priorityId: record.priorityId,
              responseTime: record.responseTime,
              resolutionTime: record.resolutionTime,
              timeUnit: record.timeUnit,
              isWorkingDay: record.isWorkingDay
            }}
            onFinish={(values) => handleEditSlaConfig(values, record)}
          >
            <ProFormSelect
              name="priorityId"
              label="优先级"
              options={priorities.filter(p => p.isActive).map(p => ({
                value: p.id,
                label: p.name
              }))}
              rules={[{ required: true, message: '请选择优先级' }]}
            />
            <ProForm.Item
              name="responseTime"
              label="响应时限"
              rules={[{ required: true, message: '请输入响应时限' }]}
            >
              <InputNumber min={1} />
            </ProForm.Item>
            <ProForm.Item
              name="resolutionTime"
              label="解决时限"
              rules={[{ required: true, message: '请输入解决时限' }]}
            >
              <InputNumber min={1} />
            </ProForm.Item>
            <ProFormSelect
              name="timeUnit"
              label="时间单位"
              options={timeUnitOptions}
              rules={[{ required: true, message: '请选择时间单位' }]}
            />
            <ProFormSwitch
              name="isWorkingDay"
              label="按工作日计算"
            />
          </ModalForm>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteSlaConfig(record)}
          >
            删除
          </Button>
        </>
      )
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
        <ProCard title="优先级配置" bordered style={{ marginBottom: 24 }}>
          <ProCard extra={
            <ModalForm
              title="添加优先级"
              trigger={<Button type="primary">添加优先级</Button>}
              layout="vertical"
              onFinish={handleAddPriority}
            >
              <ProFormText
                name="name"
                label="名称"
                rules={[{ required: true, message: '请输入优先级名称' }]}
              />
              <ProFormSelect
                name="color"
                label="颜色"
                options={colorOptions}
                rules={[{ required: true, message: '请选择颜色' }]}
              />
            </ModalForm>
          }>
            <ProTable
              columns={priorityColumns}
              request={async () => ({
                data: mockPriorities,
                success: true,
                total: mockPriorities.length
              })}
              rowKey="id"
              pagination={false}
            />
          </ProCard>
        </ProCard>
        <ProCard title="SLA配置" bordered>
          <ProCard extra={
            <ModalForm
              title="添加SLA配置"
              trigger={<Button type="primary">添加SLA配置</Button>}
              layout="vertical"
              onFinish={handleAddSlaConfig}
            >
              <ProFormSelect
                name="priorityId"
                label="优先级"
                options={priorities.filter(p => p.isActive).map(p => ({
                  value: p.id,
                  label: p.name
                }))}
                rules={[{ required: true, message: '请选择优先级' }]}
              />
              <ProForm.Item
                name="responseTime"
                label="响应时限"
                rules={[{ required: true, message: '请输入响应时限' }]}
              >
                <InputNumber min={1} />
              </ProForm.Item>
              <ProForm.Item
                name="resolutionTime"
                label="解决时限"
                rules={[{ required: true, message: '请输入解决时限' }]}
              >
                <InputNumber min={1} />
              </ProForm.Item>
              <ProFormSelect
                name="timeUnit"
                label="时间单位"
                options={timeUnitOptions}
                rules={[{ required: true, message: '请选择时间单位' }]}
              />
              <ProFormSwitch
                name="isWorkingDay"
                label="按工作日计算"
              />
            </ModalForm>
          }>
            <ProTable
              columns={slaConfigColumns}
              request={async () => ({
                data: mockSlaConfigs,
                success: true,
                total: mockSlaConfigs.length
              })}
              rowKey="id"
              pagination={false}
            />
          </ProCard>
        </ProCard>
      </div>
    </PageContainer>
  );
};

export default Sla;