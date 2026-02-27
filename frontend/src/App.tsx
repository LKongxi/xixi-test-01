import { useState } from 'react';
import { Layout, theme } from 'antd';
import { ProLayout, ProConfigProvider } from '@ant-design/pro-components';
import {
  DesktopOutlined,
  FileTextOutlined,
  SettingOutlined,
  BarChartOutlined
} from '@ant-design/icons';
import NotificationCenter from './components/NotificationCenter';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import UserTicketSubmit from './pages/user/TicketSubmit';
import UserTicketList from './pages/user/TicketList';
import UserTicketDetail from './pages/user/TicketDetail';
import AdminTicketList from './pages/admin/TicketList';
import AdminTicketDetail from './pages/admin/TicketDetail';
import ConfigLayout from './pages/admin/config';
import TicketTypes from './pages/admin/config/TicketTypes';
import Tags from './pages/admin/config/Tags';
import Sla from './pages/admin/config/Sla';
import Reports from './pages/admin/reports';

const { Header } = Layout;

const routes = [
  {
    path: '/user/tickets',
    name: '我的工单',
    icon: <DesktopOutlined />
  },
  {
    path: '/admin',
    name: '工单管理',
    icon: <DesktopOutlined />,
    children: [
      {
        path: '/admin/tickets',
        name: '工单列表'
      },
      {
        path: '/admin/reports',
        name: '统计报表'
      }
    ]
  }
];

function App() {
  const {
    token: { colorBgContainer }
  } = theme.useToken();
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <ProConfigProvider>
      <ProLayout
        title="工单管理系统"
        layout="mix"
        fixedHeader
        fixSiderbar
        collapsed={collapsed}
        onCollapse={setCollapsed}
        siderWidth={200}
        token={{
          header: {
            colorBgHeader: colorBgContainer
          },
          sider: {
            width: 200,
            collapsedWidth: 80
          }
        }}
        route={{
          path: '/',
          routes
        }}
        location={location}
        menuItemRender={(item, dom) =>
          item.path ? <Link to={item.path}>{dom}</Link> : dom
        }
        headerRender={() => (
          <Header
            style={{
              background: colorBgContainer,
              paddingInline: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 600 }}>工单管理系统 Demo</div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ marginRight: 24 }}>
                <NotificationCenter />
              </div>
              <div>当前用户：Demo</div>
            </div>
          </Header>
        )}
        rightContentRender={false}
      >
        <Layout
          style={{
            background: colorBgContainer,
            minHeight: 'calc(100vh - 64px)'
          }}
        >
          <Routes>
            {/* 前台用户页面 */}
            <Route path="/" element={<UserTicketList />} />
            <Route path="/user/tickets" element={<UserTicketList />} />
            <Route path="/user/tickets/submit" element={<UserTicketSubmit />} />
            <Route path="/user/tickets/:id" element={<UserTicketDetail />} />

            {/* 后台管理页面 */}
            <Route path="/admin/tickets" element={<AdminTicketList />} />
            <Route path="/admin/tickets/:id" element={<AdminTicketDetail />} />
            <Route path="/admin/reports" element={<Reports />} />

            {/* 系统配置页面 */}
            <Route path="/admin/config" element={<ConfigLayout />}>
              <Route path="ticket-types" element={<TicketTypes />} />
              <Route path="tags" element={<Tags />} />
              <Route path="sla" element={<Sla />} />
              <Route index element={<TicketTypes />} />
            </Route>

            {/* 兜底重定向 */}
            <Route
              path="*"
              element={<UserTicketList />}
            />
          </Routes>
        </Layout>
      </ProLayout>
    </ProConfigProvider>
  );
}

export default App;

