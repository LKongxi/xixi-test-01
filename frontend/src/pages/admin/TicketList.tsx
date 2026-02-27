import {
  PageContainer,
  ProTable,
  ProColumns
} from '@ant-design/pro-components';
import { Space, Button } from 'antd';
import { Link } from 'react-router-dom';
import {
  TicketType,
  TicketTypeTag,
  TicketPriority,
  TicketPriorityTag,
  TicketStatus,
  TicketStatusTag
} from '../../components/TicketMeta';

interface AdminTicketItem {
  id: string;
  ticketNo: string;
  ticketType: TicketType;
  title: string;
  priority: TicketPriority;
  status: TicketStatus;
  sourceChannel: string;
  submitter: string;
  handler: string;
  orgGroup: string;
  orgCompany: string;
  orgDept: string;
  createdAt: string;
  updatedAt: string;
}

const mockAdminData: AdminTicketItem[] = [
  {
    id: '1',
    ticketNo: 'T20260226001',
    ticketType: 'bug',
    title: '订单详情页点击提交费用时系统出现报错',
    priority: 'high',
    status: 'processing',
    sourceChannel: '订单详情页',
    submitter: '张三',
    handler: '李四',
    orgGroup: 'XX集团',
    orgCompany: 'XX物流有限公司',
    orgDept: '财务部',
    createdAt: '2026-02-25 10:00:00',
    updatedAt: '2026-02-26 09:00:00'
  },
  {
    id: '2',
    ticketNo: 'T20260226002',
    ticketType: 'bug',
    title: '运费结算页面加载过慢',
    priority: 'high',
    status: 'resolved',
    sourceChannel: '运费结算页',
    submitter: '王五',
    handler: '李四',
    orgGroup: 'XX集团',
    orgCompany: 'XX物流有限公司',
    orgDept: '运营部',
    createdAt: '2026-02-24 16:30:00',
    updatedAt: '2026-02-25 11:20:00'
  },
  {
    id: '3',
    ticketNo: 'T20260226003',
    ticketType: 'requirement',
    title: '希望增加批量导出订单功能',
    priority: 'normal',
    status: 'new',
    sourceChannel: '订单列表页',
    submitter: '赵六',
    handler: '李四',
    orgGroup: 'XX集团',
    orgCompany: 'XX物流有限公司',
    orgDept: '运营部',
    createdAt: '2026-02-26 08:00:00',
    updatedAt: '2026-02-26 08:00:00'
  },
  {
    id: '4',
    ticketNo: 'T20260226004',
    ticketType: 'bug',
    title: '运单跟踪页面刷新后数据丢失',
    priority: 'high',
    status: 'closed',
    sourceChannel: '轨迹页',
    submitter: '孙七',
    handler: '李四',
    orgGroup: 'XX集团',
    orgCompany: 'XX物流有限公司',
    orgDept: '客服部',
    createdAt: '2026-02-23 14:00:00',
    updatedAt: '2026-02-25 16:30:00'
  },
  {
    id: '5',
    ticketNo: 'T20260226005',
    ticketType: 'bug',
    title: '登录页面验证码不显示',
    priority: 'urgent',
    status: 'closed',
    sourceChannel: '登录页',
    submitter: '周八',
    handler: '李四',
    orgGroup: 'XX集团',
    orgCompany: 'XX物流有限公司',
    orgDept: '技术部',
    createdAt: '2026-02-22 09:00:00',
    updatedAt: '2026-02-22 11:00:00'
  }
];

const priorityTagMap: Record<
  AdminTicketItem['priority'],
  { text: string; color: string }
> = {
  normal: { text: '普通', color: 'default' },
  high: { text: '高', color: 'orange' },
  urgent: { text: '紧急', color: 'red' }
};

const statusTextMap: Record<AdminTicketItem['status'], string> = {
  new: '新建',
  assigned: '已分配',
  processing: '处理中',
  pending_user: '待用户反馈',
  resolved: '已解决',
  closed: '已关闭'
};

const columns: ProColumns<AdminTicketItem>[] = [
  {
    title: '工单号',
    dataIndex: 'ticketNo',
    width: 140,
    fixed: 'left',
    render: (_, record) => <Link to={`/admin/tickets/${record.id}`}>{record.ticketNo}</Link>
  },
  {
    title: '工单类型',
    dataIndex: 'ticketType',
    valueType: 'select',
    valueEnum: {
      requirement: { text: '需求' },
      bug: { text: 'Bug' }
    },
    render: (_, record) => <TicketTypeTag type={record.ticketType} />,
    width: 130
  },
  {
    title: '标题',
    dataIndex: 'title',
    ellipsis: true
  },
  {
    title: '优先级',
    dataIndex: 'priority',
    valueType: 'select',
    valueEnum: {
      normal: { text: '普通' },
      high: { text: '高' },
      urgent: { text: '紧急' }
    },
    render: (_, record) => {
      const p = priorityTagMap[record.priority];
      return <TicketPriorityTag priority={record.priority} />;
    },
    width: 90
  },
  {
    title: '状态',
    dataIndex: 'status',
    valueType: 'select',
    valueEnum: {
      new: { text: '新建' },
      assigned: { text: '已分配' },
      processing: { text: '处理中' },
      pending_user: { text: '待用户反馈' },
      resolved: { text: '已解决' },
      closed: { text: '已关闭' }
    },
    render: (_, record) => <TicketStatusTag status={record.status} />,
    width: 110
  },
  {
    title: '来源渠道',
    dataIndex: 'sourceChannel',
    width: 120,
    search: false
  },
  {
    title: '提交人',
    dataIndex: 'submitter',
    width: 100
  },
  {
    title: '所属集团',
    dataIndex: 'orgGroup',
    width: 120
  },
  {
    title: '所属公司',
    dataIndex: 'orgCompany',
    width: 120
  },
  {
    title: '所属部门',
    dataIndex: 'orgDept',
    width: 120
  },
  {
    title: '当前处理人',
    dataIndex: 'handler',
    width: 120
  },
  {
    title: '创建时间',
    dataIndex: 'createdAt',
    valueType: 'dateTime',
    width: 180
  },
  {
    title: '最后更新时间',
    dataIndex: 'updatedAt',
    valueType: 'dateTime',
    width: 180,
    search: false
  }
];

const AdminTicketList: React.FC = () => {
  return (
    <PageContainer>
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          overflowX: 'auto'
        }}
      >
        <ProTable<AdminTicketItem>
          rowKey="id"
          headerTitle="工单列表（后台）"
          columns={columns}
          search={{
            labelWidth: 'auto'
          }}
          pagination={{
            pageSize: 10
          }}
          scroll={{ x: 1500 }}
          request={async () => {
            // TODO: 替换为真实后台工单查询接口
            return {
              data: mockAdminData,
              success: true,
              total: mockAdminData.length
            };
          }}
        />
      </div>
    </PageContainer>
  );
};

export default AdminTicketList;

