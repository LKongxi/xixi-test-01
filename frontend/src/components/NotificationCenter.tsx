import { useState } from 'react';
import { Popover, List, Button, Badge, message, Checkbox, Divider, Tag, Space, Modal } from 'antd';
import { BellOutlined, CheckOutlined, DeleteOutlined, SettingOutlined, AlertOutlined, MessageOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

interface Notification {
  id: string;
  title: string;
  content: string;
  ticketId: string;
  ticketNo: string;
  type: 'status_change' | 'reply' | 'system';
  isRead: boolean;
  createdAt: string;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: '工单状态变更',
    content: '您的工单 T20260226001 状态已变更为 已解决',
    ticketId: '1',
    ticketNo: 'T20260226001',
    type: 'status_change',
    isRead: false,
    createdAt: '2026-02-26 15:30:00'
  },
  {
    id: '2',
    title: '工单回复',
    content: '您的工单 T20260226002 有新的回复',
    ticketId: '2',
    ticketNo: 'T20260226002',
    type: 'reply',
    isRead: false,
    createdAt: '2026-02-26 14:20:00'
  },
  {
    id: '3',
    title: '系统通知',
    content: '系统将于 2026-02-27 进行维护，预计维护时间 2 小时',
    ticketId: '',
    ticketNo: '',
    type: 'system',
    isRead: false,
    createdAt: '2026-02-26 10:00:00'
  }
];

const NotificationCenter: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [visible, setVisible] = useState(false);
  const [settingsModalVisible, setSettingsModalVisible] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
    statusChange: true,
    reply: true,
    system: true,
    sms: false
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleMarkAsRead = (notification: Notification) => {
    const updatedNotifications = notifications.map(n => {
      if (n.id === notification.id) {
        return {
          ...n,
          isRead: true
        };
      }
      return n;
    });
    setNotifications(updatedNotifications);
    message.success('通知已标记为已读');
  };

  const handleMarkAllAsRead = () => {
    const updatedNotifications = notifications.map(n => ({
      ...n,
      isRead: true
    }));
    setNotifications(updatedNotifications);
    message.success('所有通知已标记为已读');
  };

  const handleDelete = (notification: Notification) => {
    const updatedNotifications = notifications.filter(n => n.id !== notification.id);
    setNotifications(updatedNotifications);
    message.success('通知已删除');
  };

  const handleDeleteAll = () => {
    setNotifications([]);
    message.success('所有通知已删除');
  };

  const handleSettingChange = (e: any) => {
    const { name, checked } = e.target;
    setNotificationSettings({
      ...notificationSettings,
      [name]: checked
    });
  };

  const handleSaveSettings = () => {
    message.success('通知设置已保存');
    setSettingsModalVisible(false);
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'status_change':
        return <AlertOutlined style={{ color: '#1890ff' }} />;
      case 'reply':
        return <MessageOutlined style={{ color: '#52c41a' }} />;
      case 'system':
        return <InfoCircleOutlined style={{ color: '#fa8c16' }} />;
      default:
        return <InfoCircleOutlined />;
    }
  };

  const getNotificationTag = (type: Notification['type']) => {
    switch (type) {
      case 'status_change':
        return <Tag color="blue">工单状态</Tag>;
      case 'reply':
        return <Tag color="green">工单回复</Tag>;
      case 'system':
        return <Tag color="orange">系统通知</Tag>;
      default:
        return null;
    }
  };

  const content = (
    <div style={{ width: 450, maxHeight: 500, overflowY: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, padding: '0 16px' }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>通知中心</h3>
        <div style={{ display: 'flex' }}>
          <Button size="small" onClick={handleMarkAllAsRead} style={{ marginRight: 8 }}>
            全部已读
          </Button>
          <Button size="small" danger onClick={handleDeleteAll}>
            清空
          </Button>
        </div>
      </div>
      {notifications.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 40 }}>
          <InfoCircleOutlined style={{ fontSize: 48, color: '#d9d9d9', marginBottom: 16 }} />
          <p style={{ color: '#999' }}>暂无通知</p>
        </div>
      ) : (
        <List
          dataSource={notifications}
          renderItem={(notification) => (
            <List.Item
              key={notification.id}
              style={{
                padding: 16,
                backgroundColor: notification.isRead ? 'transparent' : '#f6ffed',
                borderLeft: notification.isRead ? 'none' : '3px solid #52c41a',
                transition: 'all 0.3s'
              }}
              hoverable
              actions={[
                <Button
                  type="link"
                  size="small"
                  icon={<CheckOutlined />}
                  onClick={() => handleMarkAsRead(notification)}
                  disabled={notification.isRead}
                  style={{ color: notification.isRead ? '#999' : '#1890ff', padding: '0 4px', fontSize: '12px' }}
                >
                  已读
                </Button>,
                <Button
                  type="link"
                  size="small"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleDelete(notification)}
                  style={{ padding: '0 4px', fontSize: '12px' }}
                >
                  删除
                </Button>
              ]}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
                <div style={{ marginRight: 12, marginTop: 2, flexShrink: 0 }}>
                  {getNotificationIcon(notification.type)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
                    <h4 style={{ margin: 0, fontSize: 14, fontWeight: 500, flex: 1, minWidth: 0, marginRight: 8 }}>{notification.title}</h4>
                    {getNotificationTag(notification.type)}
                  </div>
                  <p style={{ margin: 0, fontSize: 13, lineHeight: 1.4, color: '#666', marginBottom: 8, wordBreak: 'break-word' }}>{notification.content}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: '#999' }}>
                    <span>{notification.createdAt}</span>
                    {notification.ticketNo && (
                      <Link to={`/user/tickets/${notification.ticketId}`} style={{ color: '#1890ff' }}>
                        查看工单
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </List.Item>
          )}
        />
      )}
      <Divider style={{ margin: '16px 0' }} />
      <div style={{ padding: '0 16px 16px' }}>
        <Button 
          size="small" 
          icon={<SettingOutlined />} 
          onClick={() => setSettingsModalVisible(true)}
          style={{ width: '100%', justifyContent: 'center' }}
        >
          通知设置
        </Button>
      </div>

      <Modal
        title="通知设置"
        open={settingsModalVisible}
        onCancel={() => setSettingsModalVisible(false)}
        footer={[
          <Button key="cancel" onClick={() => setSettingsModalVisible(false)}>
            取消
          </Button>,
          <Button key="save" type="primary" onClick={handleSaveSettings}>
            保存设置
          </Button>
        ]}
      >
        <Space direction="vertical" style={{ width: '100%', marginTop: 16 }}>
          <Checkbox
            name="statusChange"
            checked={notificationSettings.statusChange}
            onChange={handleSettingChange}
          >
            工单状态变更通知
          </Checkbox>
          <Checkbox
            name="reply"
            checked={notificationSettings.reply}
            onChange={handleSettingChange}
          >
            工单回复通知
          </Checkbox>
          <Checkbox
            name="system"
            checked={notificationSettings.system}
            onChange={handleSettingChange}
          >
            系统通知
          </Checkbox>
          <Checkbox
            name="sms"
            checked={notificationSettings.sms}
            onChange={handleSettingChange}
          >
            短信通知（可选）
          </Checkbox>
        </Space>
      </Modal>
    </div>
  );

  return (
    <Popover
      content={content}
      title={null}
      trigger="click"
      placement="bottomRight"
      onOpenChange={setVisible}
      visible={visible}
      overlayStyle={{
        borderRadius: 8,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        border: 'none'
      }}
    >
      <div style={{ position: 'relative', cursor: 'pointer', padding: 8 }}>
        <BellOutlined style={{ fontSize: 20, color: '#666' }} />
        {unreadCount > 0 && (
          <Badge 
            count={unreadCount} 
            style={{ 
              backgroundColor: '#ff4d4f',
              boxShadow: '0 0 0 2px #fff'
            }} 
          />
        )}
      </div>
    </Popover>
  );
};

export default NotificationCenter;