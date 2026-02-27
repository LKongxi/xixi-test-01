import { useState } from 'react';
import {
  PageContainer,
  ProCard,
  ProDescriptions,
  ProForm,
  ProFormTextArea,
  ProFormUploadButton
} from '@ant-design/pro-components';
import { Timeline, message, Button, Rate, Modal } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import {
  TicketTypeTag,
  TicketStatusTag,
  TicketPriorityTag
} from '../../components/TicketMeta';
import { LeftOutlined } from '@ant-design/icons';

const UserTicketDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState<number>(0);
  const [appendModalVisible, setAppendModalVisible] = useState<boolean>(false);

  const handleBack = () => {
    navigate('/user/tickets');
  };

  const handleAppendModalOpen = () => {
    setAppendModalVisible(true);
  };

  const handleAppendModalClose = () => {
    setAppendModalVisible(false);
  };

  // TODO: 根据 id 请求真实数据
  const ticket = {
    ticketNo: 'T20260226001',
    ticketType: 'bug' as const,
    title: '订单详情页点击提交费用时系统出现报错',
    status: 'processing',
    priority: 'high',
    orgGroup: 'XX集团',
    orgCompany: 'XX物流有限公司',
    orgDept: '财务部',
    createdAt: '2026-02-25 10:00:00',
    updatedAt: '2026-02-26 09:00:00',
    description: '在订单详情页点击提交费用按钮时，系统出现报错，无法完成费用提交操作。错误信息：系统内部错误，请联系管理员。操作路径：订单管理 > 订单详情 > 费用管理 > 提交费用。系统环境：Windows 10, Chrome 120.0.6099.130。'
  };

  return (
    <PageContainer
      header={{
        title: (
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Button
              type="link"
              icon={<LeftOutlined />}
              onClick={handleBack}
              style={{ marginRight: 16 }}
            >
              返回
            </Button>
            <span>工单详情</span>
          </div>
        ),
        extra: (
          <Button
            type="default"
            icon={<PlusOutlined />}
            onClick={handleAppendModalOpen}
          >
            追加说明
          </Button>
        )
      }}
    >
      <ProCard title="工单概览" bordered>
        <ProDescriptions
          column={3}
          dataSource={ticket}
          columns={[
            {
              title: '工单号',
              dataIndex: 'ticketNo'
            },
            {
              title: '状态',
              dataIndex: 'status',
              render: (_, record) => <TicketStatusTag status={record.status as any} />
            },
            {
              title: '工单类型',
              dataIndex: 'ticketType',
              render: (_, record) => <TicketTypeTag type={record.ticketType as any} />
            },
            {
              title: '优先级',
              dataIndex: 'priority',
              render: (_, record) => (
                <TicketPriorityTag priority={record.priority as any} />
              )
            },
            {
              title: '所属集团',
              dataIndex: 'orgGroup'
            },
            {
              title: '所属公司',
              dataIndex: 'orgCompany'
            },
            {
              title: '所属部门',
              dataIndex: 'orgDept'
            },
            {
              title: '创建时间',
              dataIndex: 'createdAt'
            },
            {
              title: '最后更新时间',
              dataIndex: 'updatedAt'
            }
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
          items={[
            {
              children: <div style={{ padding: '8px 0' }}>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: 4 }}>2026-02-25 10:00</div>
                <div style={{ marginBottom: 4 }}><strong>操作人：</strong>用户</div>
                <div style={{ display: 'inline-block', border: '1px solid #d9d9d9', borderRadius: 4, padding: '2px 8px', marginBottom: 4, backgroundColor: '#f5f5f5' }}>
                  当前状态：新建
                </div>
                <div style={{ marginTop: 4 }}><strong>附带信息：</strong>创建工单</div>
              </div>
            },
            {
              children: <div style={{ padding: '8px 0' }}>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: 4 }}>2026-02-25 10:10</div>
                <div style={{ marginBottom: 4 }}><strong>操作人：</strong>后台人员李四</div>
                <div style={{ display: 'inline-block', border: '1px solid #d9d9d9', borderRadius: 4, padding: '2px 8px', marginBottom: 4, backgroundColor: '#f5f5f5' }}>
                  当前状态：处理中
                </div>
                <div style={{ marginTop: 4 }}><strong>附带信息：</strong>已收到您的工单，正在排查系统报错问题。</div>
              </div>
            },
            {
              children: <div style={{ padding: '8px 0' }}>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: 4 }}>2026-02-25 11:00</div>
                <div style={{ marginBottom: 4 }}><strong>操作人：</strong>后台人员李四</div>
                <div style={{ display: 'inline-block', border: '1px solid #d9d9d9', borderRadius: 4, padding: '2px 8px', marginBottom: 4, backgroundColor: '#f5f5f5' }}>
                  当前状态：处理中
                </div>
                <div style={{ marginTop: 4 }}><strong>附带信息：</strong>已定位到错误原因，正在修复中，预计今日完成。</div>
              </div>
            }
          ]}
        />
      </ProCard>

      <Modal
        title="追加说明"
        open={appendModalVisible}
        onCancel={handleAppendModalClose}
        footer={null}
      >
        <ProForm
          layout="vertical"
          submitter={{
            searchConfig: {
              submitText: '提交追加说明'
            },
            onSubmit: (values) => {
              console.log('追加说明：', values, ' ticketId: ', id);
              message.success('已提交追加说明');
              setAppendModalVisible(false);
            }
          }}
        >
          <ProFormTextArea
            name="appendMessage"
            label="补充说明"
            fieldProps={{ rows: 3, maxLength: 500, showCount: true }}
          />
          <ProFormUploadButton
            name="appendAttachments"
            label="补充附件"
            max={3}
            fieldProps={{
              listType: 'picture-card'
            }}
          />
        </ProForm>
      </Modal>

      {ticket.status === 'resolved' && (
        <ProCard title="评价工单处理结果" bordered style={{ marginTop: 16 }}>
          <ProForm
            layout="vertical"
            submitter={{
              searchConfig: {
                submitText: '提交评价'
              }
            }}
            onFinish={async (values) => {
              const submitValues = { ...values, rating };
              console.log('评价工单：', submitValues, ' ticketId: ', id);
              message.success('已提交评价');
            }}
          >
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', marginBottom: 8 }}>满意度评价</label>
              <Rate 
                defaultValue={rating} 
                onChange={setRating} 
                style={{ fontSize: 24 }} 
              />
            </div>
            <ProFormTextArea
              name="comment"
              label="评价内容"
              fieldProps={{ rows: 3, maxLength: 500, showCount: true }}
              placeholder="请输入您对工单处理结果的评价..."
            />
          </ProForm>
        </ProCard>
      )}
    </PageContainer>
  );
};

export default UserTicketDetail;

