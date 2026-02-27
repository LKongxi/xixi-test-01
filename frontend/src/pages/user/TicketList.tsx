import {
  PageContainer,
  ProTable,
  ProColumns
} from '@ant-design/pro-components';
import { Link } from 'react-router-dom';
import { Button } from 'antd';
import {
  TicketType,
  TicketTypeTag,
  TicketStatusTag
} from '../../components/TicketMeta';

interface TicketItem {
  id: string;
  ticketNo: string;
  ticketType: TicketType;
  title: string;
  status: 'new' | 'processing' | 'resolved' | 'closed';
  orgGroup: string;
  orgCompany: string;
  orgDept: string;
  createdAt: string;
  updatedAt: string;
}

const mockData: TicketItem[] = [
  {
    id: '1',
    ticketNo: 'T20260226001',
    ticketType: 'bug',
    title: '订单详情页点击提交费用时系统出现报错',
    status: 'processing',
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
    status: 'resolved',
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
    status: 'new',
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
    status: 'closed',
    orgGroup: 'XX集团',
    orgCompany: 'XX物流有限公司',
    orgDept: '客服部',
    createdAt: '2026-02-23 14:00:00',
    updatedAt: '2026-02-25 16:30:00'
  }
];

const columns: ProColumns<TicketItem>[] = [
  {
    title: '工单号',
    dataIndex: 'ticketNo',
    render: (_, record) => <Link to={`/user/tickets/${record.id}`}>{record.ticketNo}</Link>
  },
  {
    title: '工单类型',
    dataIndex: 'ticketType',
    valueType: 'select',
    valueEnum: {
      requirement: { text: '需求' },
      bug: { text: 'Bug' }
    },
    render: (_, record) => <TicketTypeTag type={record.ticketType} />
  },
  {
    title: '标题',
    dataIndex: 'title',
    ellipsis: true
  },
  {
    title: '状态',
    dataIndex: 'status',
    valueType: 'select',
    valueEnum: {
      new: { text: '新建' },
      processing: { text: '处理中' },
      resolved: { text: '已解决' },
      closed: { text: '已关闭' }
    },
    render: (_, record) => <TicketStatusTag status={record.status as any} />
  },
  {
    title: '所属集团',
    dataIndex: 'orgGroup',
    ellipsis: true
  },
  {
    title: '所属公司',
    dataIndex: 'orgCompany',
    ellipsis: true
  },
  {
    title: '所属部门',
    dataIndex: 'orgDept',
    ellipsis: true
  },
  {
    title: '创建时间',
    dataIndex: 'createdAt',
    valueType: 'dateTime'
  },
  {
    title: '最后更新时间',
    dataIndex: 'updatedAt',
    valueType: 'dateTime'
  }
];

const UserTicketList: React.FC = () => {
  return (
    <PageContainer>
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          overflowX: 'auto'
        }}
      >
        <ProTable<TicketItem>
          rowKey="id"
          headerTitle="我的工单"
          columns={columns}
          search={{
            labelWidth: 'auto'
          }}
          scroll={{ x: 'max-content' }}
          toolBarRender={() => [
            <Button key="submit" type="default" style={{ border: '1px solid #1890ff', color: '#1890ff' }}>
              <Link to="/user/tickets/submit" style={{ color: '#1890ff', textDecoration: 'none' }}>
                提交工单
              </Link>
            </Button>
          ]}
          request={async () => {
            // TODO: 替换为实际“我的工单”查询接口
            return {
              data: mockData,
              success: true,
              total: mockData.length
            };
          }}
        />
      </div>
    </PageContainer>
  );
};

export default UserTicketList;

