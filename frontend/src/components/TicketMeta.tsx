import { Tag } from 'antd';

export type TicketType = 'requirement' | 'bug';

export type TicketStatus =
  | 'new'
  | 'assigned'
  | 'processing'
  | 'pending_user'
  | 'resolved'
  | 'closed';

export type TicketPriority = 'normal' | 'high' | 'urgent';

export const TicketTypeTag: React.FC<{ type: TicketType }> = ({ type }) => {
  const isBug = type === 'bug';
  return (
    <Tag color={isBug ? 'error' : 'processing'}>
      {isBug ? 'Bug' : '需求'}
    </Tag>
  );
};

export const TicketStatusTag: React.FC<{ status: TicketStatus }> = ({
  status
}) => {
  const map: Record<TicketStatus, { text: string; color: string }> = {
    new: { text: '新建', color: 'default' },
    assigned: { text: '已分配', color: 'default' },
    processing: { text: '处理中', color: 'processing' },
    pending_user: { text: '待用户反馈', color: 'warning' },
    resolved: { text: '已解决', color: 'success' },
    closed: { text: '已关闭', color: 'default' }
  };
  const info = map[status];
  return <Tag color={info.color}>{info.text}</Tag>;
};

export const TicketPriorityTag: React.FC<{ priority: TicketPriority }> = ({
  priority
}) => {
  const map: Record<TicketPriority, { text: string; color: string }> = {
    normal: { text: '普通', color: 'default' },
    high: { text: '高', color: 'orange' },
    urgent: { text: '紧急', color: 'red' }
  };
  const info = map[priority];
  return <Tag color={info.color}>{info.text}</Tag>;
};

