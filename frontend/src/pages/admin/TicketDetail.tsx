import { useState } from 'react';
import {
  PageContainer,
  ProCard,
  ProDescriptions,
  ProFormSelect,
  ProFormTextArea,
  ModalForm
} from '@ant-design/pro-components';
import { Button, Space, Timeline, message } from 'antd';
import { useParams, useNavigate } from 'react-router-dom';
import {
  TicketTypeTag,
  TicketStatusTag,
  TicketPriorityTag
} from '../../components/TicketMeta';
import { LeftOutlined } from '@ant-design/icons';

const AdminTicketDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/admin/tickets');
  };

  // TODO: 根据 id 请求真实数据
  const ticket = {
    ticketNo: 'T20260226001',
    ticketType: 'bug' as const,
    title: '订单详情页点击提交费用时系统出现报错',
    status: 'processing',
    priority: 'high',
    handler: '李四',
    sourceChannel: '订单详情页',
    submitter: '张三',
    orgGroup: 'XX集团',
    orgCompany: 'XX物流有限公司',
    orgDept: '财务部',
    createdAt: '2026-02-25 10:00:00',
    updatedAt: '2026-02-26 09:00:00',
    description: '在订单详情页点击提交费用按钮时，系统出现报错，无法完成费用提交操作。错误信息：系统内部错误，请联系管理员。操作路径：订单管理 > 订单详情 > 费用管理 > 提交费用。系统环境：Windows 10, Chrome 120.0.6099.130。'
  };

  const [timelineItems, setTimelineItems] = useState<
    { children: React.ReactNode; color?: string }[]
  >([
    {
      children: <div style={{ padding: '8px 0' }}>
        <div style={{ fontSize: '14px', color: '#666', marginBottom: 4 }}>2026-02-25 10:00</div>
        <div style={{ marginBottom: 4 }}><strong>操作人：</strong>用户</div>
        <div style={{ display: 'inline-block', border: '1px solid #d9d9d9', borderRadius: 4, padding: '2px 8px', marginBottom: 4, backgroundColor: '#f5f5f5' }}>
          当前状态：新建
        </div>
        <div style={{ marginTop: 4 }}><strong>附带信息：</strong>创建工单</div>
      </div>,
      color: 'gray'
    },
    {
      children: <div style={{ padding: '8px 0' }}>
        <div style={{ fontSize: '14px', color: '#666', marginBottom: 4 }}>2026-02-25 10:10</div>
        <div style={{ marginBottom: 4 }}><strong>操作人：</strong>后台人员李四</div>
        <div style={{ display: 'inline-block', border: '1px solid #d9d9d9', borderRadius: 4, padding: '2px 8px', marginBottom: 4, backgroundColor: '#f5f5f5' }}>
          当前状态：处理中
        </div>
        <div style={{ marginTop: 4 }}><strong>附带信息：</strong>已收到您的工单，正在排查系统报错问题。</div>
      </div>,
      color: 'blue'
    },
    {
      children: <div style={{ padding: '8px 0' }}>
        <div style={{ fontSize: '14px', color: '#666', marginBottom: 4 }}>2026-02-25 11:00</div>
        <div style={{ marginBottom: 4 }}><strong>操作人：</strong>后台人员李四</div>
        <div style={{ display: 'inline-block', border: '1px solid #d9d9d9', borderRadius: 4, padding: '2px 8px', marginBottom: 4, backgroundColor: '#f5f5f5' }}>
          当前状态：处理中
        </div>
        <div style={{ marginTop: 4 }}><strong>附带信息：</strong>已定位到错误原因，正在修复中，预计今日完成。</div>
      </div>,
      color: 'blue'
    }
  ]);

  const statusTextMap: Record<string, string> = {
    processing: '处理中',
    pending_user: '待用户反馈',
    resolved: '已解决',
    closed: '关闭'
  };

  return (
    <PageContainer
      header={{
        title: (
          <Space>
            <Button
              type="link"
              icon={<LeftOutlined />}
              onClick={handleBack}
              style={{ marginRight: 8 }}
            >
              返回工单列表
            </Button>
            <span>工单详情</span>
          </Space>
        ),
        extra: (
          <Space>
            <ModalForm
              title="处理工单"
              trigger={<Button type="primary">处理工单</Button>}
              layout="vertical"
              submitter={{
                searchConfig: {
                  submitText: '提交',
                  resetText: '重置'
                }
              }}
              onFinish={async (values) => {
                const now = new Date();
                const timeStr = now.toISOString().slice(0, 19).replace('T', ' ');
                const statusText =
                  (values.status && statusTextMap[values.status]) || '处理中';
                const replyText = values.reply ? `对用户回复：${values.reply}` : '';
                const internalNoteText = values.internalNote ? `内部备注：${values.internalNote}` : '';

                setTimelineItems((prev) => [
                  ...prev,
                  {
                    children: <div style={{ padding: '8px 0' }}>
                      <div style={{ fontSize: '14px', color: '#666', marginBottom: 4 }}>{timeStr}</div>
                      <div style={{ marginBottom: 4 }}><strong>操作人：</strong>后台人员</div>
                      <div style={{ display: 'inline-block', border: '1px solid #d9d9d9', borderRadius: 4, padding: '2px 8px', marginBottom: 4, backgroundColor: '#f5f5f5' }}>
                        当前状态：{statusText}
                      </div>
                      <div style={{ marginTop: 4 }}><strong>附带信息：</strong></div>
                      {replyText && <div style={{ marginLeft: 20, marginTop: 4 }}>{replyText}</div>}
                      {internalNoteText && <div style={{ marginLeft: 20, marginTop: 4 }}>{internalNoteText}</div>}
                    </div>,
                    color: 'blue'
                  }
                ]);

                console.log('处理工单：', values, ' ticketId: ', id);
                message.success('已提交处理结果');
                return true;
              }}
            >
              <ProFormSelect
                name="status"
                label="更新状态"
                options={[
                  { label: '处理中', value: 'processing' },
                  { label: '待用户反馈', value: 'pending_user' },
                  { label: '已解决', value: 'resolved' },
                  { label: '关闭', value: 'closed' }
                ]}
                rules={[{ required: true, message: '请选择状态' }]}
              />
              <ProFormTextArea
                name="reply"
                label="对用户回复"
                fieldProps={{ rows: 3, maxLength: 500, showCount: true }}
              />
              <ProFormTextArea
                name="internalNote"
                label="内部备注（用户不可见）"
                fieldProps={{ rows: 3, maxLength: 500, showCount: true }}
              />
            </ModalForm>
            <Button danger>关闭工单</Button>
          </Space>
        )
      }}
    >
      <ProCard title="工单概览" bordered>
        <ProDescriptions
          column={3}
          dataSource={ticket}
          columns={[
            { title: '工单号', dataIndex: 'ticketNo' },
            {
              title: '状态',
              dataIndex: 'status',
              render: (_, record) => <TicketStatusTag status={record.status as any} />
            },
            {
              title: '工单类型',
              dataIndex: 'ticketType',
              render: (_, record) => (
                <TicketTypeTag type={record.ticketType as any} />
              )
            },
            {
              title: '优先级',
              dataIndex: 'priority',
              render: (_, record) => (
                <TicketPriorityTag priority={record.priority as any} />
              )
            },
            { title: '当前处理人', dataIndex: 'handler' },
            { title: '来源渠道', dataIndex: 'sourceChannel' },
            { title: '提交人', dataIndex: 'submitter' },
            { title: '所属集团', dataIndex: 'orgGroup' },
            { title: '所属公司', dataIndex: 'orgCompany' },
            { title: '所属部门', dataIndex: 'orgDept' },
            { title: '创建时间', dataIndex: 'createdAt' },
            { title: '最后更新时间', dataIndex: 'updatedAt' }
          ]}
        />
      </ProCard>

      <ProCard title="问题内容" bordered style={{ marginTop: 16 }}>
        <div style={{ marginBottom: 16 }}>
          <h3 style={{ marginBottom: 8 }}>{ticket.title}</h3>
          <p style={{ marginBottom: 8, lineHeight: '1.5' }}>{ticket.description}</p>
          {/* TODO: 附件预览区域 */}
        </div>
      </ProCard>


      <ProCard title="处理进度" bordered style={{ marginTop: 16 }}>
        <Timeline
          items={timelineItems}
        />
      </ProCard>

      <ProCard title="用户评价" bordered style={{ marginTop: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ marginRight: 8 }}>满意度：</span>
          <div style={{ display: 'flex' }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} style={{ fontSize: 20, color: star <= 4 ? '#faad14' : '#d9d9d9', marginRight: 4 }}>
                ★
              </span>
            ))}
          </div>
        </div>
        <div>
          <span style={{ display: 'block', marginBottom: 8 }}>评价内容：</span>
          <p style={{ padding: 12, backgroundColor: '#f5f5f5', borderRadius: 4 }}>
            后台人员处理及时，问题解决迅速，非常满意。
          </p>
        </div>
        <div style={{ marginTop: 12 }}>
          <span style={{ display: 'block', marginBottom: 4 }}>评价时间：</span>
          <span>2026-02-26 15:30:00</span>
        </div>
      </ProCard>
    </PageContainer>
  );
};

export default AdminTicketDetail;

