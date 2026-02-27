import { useState } from 'react';
import { PageContainer, ProCard, Statistic } from '@ant-design/pro-components';
import { Card, Space, Typography, DatePicker, Select, Row, Col } from 'antd';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const { RangePicker } = DatePicker;
const { Option } = Select;
const { Title } = Typography;

interface TicketStat {
  type: string;
  count: number;
  percentage: number;
}

interface StatusStat {
  status: string;
  count: number;
  percentage: number;
}

interface TimeStat {
  date: string;
  count: number;
}

const mockTypeStats: TicketStat[] = [
  {
    type: 'Bug',
    count: 120,
    percentage: 60
  },
  {
    type: '需求',
    count: 80,
    percentage: 40
  }
];

const mockStatusStats: StatusStat[] = [
  {
    status: '新建',
    count: 20,
    percentage: 10
  },
  {
    status: '处理中',
    count: 60,
    percentage: 30
  },
  {
    status: '待用户反馈',
    count: 10,
    percentage: 5
  },
  {
    status: '已解决',
    count: 80,
    percentage: 40
  },
  {
    status: '已关闭',
    count: 30,
    percentage: 15
  }
];

const mockTimeStats: TimeStat[] = [
  {
    date: '2026-02-20',
    count: 10
  },
  {
    date: '2026-02-21',
    count: 15
  },
  {
    date: '2026-02-22',
    count: 20
  },
  {
    date: '2026-02-23',
    count: 18
  },
  {
    date: '2026-02-24',
    count: 25
  },
  {
    date: '2026-02-25',
    count: 30
  },
  {
    date: '2026-02-26',
    count: 22
  }
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const Reports: React.FC = () => {
  const [dateRange, setDateRange] = useState<any>(null);
  const [groupBy, setGroupBy] = useState('type');

  const totalTickets = mockTypeStats.reduce((sum, stat) => sum + stat.count, 0);
  const resolvedTickets = mockStatusStats.find(stat => stat.status === '已解决')?.count || 0;
  const resolutionRate = totalTickets > 0 ? (resolvedTickets / totalTickets * 100).toFixed(2) : '0.00';

  const handleDateChange = (dates: any) => {
    setDateRange(dates);
    // TODO: 根据选择的日期范围更新统计数据
  };

  const handleGroupByChange = (value: string) => {
    setGroupBy(value);
    // TODO: 根据选择的分组维度更新统计数据
  };

  return (
    <PageContainer>
      <ProCard
        title="工单统计报表"
        bordered
        extra={
          <Space>
            <RangePicker onChange={handleDateChange} />
            <Select defaultValue="type" style={{ width: 120 }} onChange={handleGroupByChange}>
              <Option value="type">按类型</Option>
              <Option value="status">按状态</Option>
              <Option value="date">按日期</Option>
            </Select>
          </Space>
        }
      >
        <Row gutter={16} style={{ marginBottom: 24 }}>
          <Col span={6}>
            <Card>
              <Statistic title="总工单数" value={totalTickets} />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic title="已解决工单" value={resolvedTickets} />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic title="解决率" value={resolutionRate} suffix="%" />
            </Card>
          </Col>
          <Col span={6}>
            <Card>
              <Statistic title="平均处理时间" value={2.5} suffix="小时" />
            </Card>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <ProCard title="工单类型分布" bordered>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={mockTypeStats}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }: { name?: string; percent?: number }) => `${name || ''}: ${((percent || 0) * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {mockTypeStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ProCard>
          </Col>
          <Col span={12}>
            <ProCard title="工单状态分布" bordered>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={mockStatusStats}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }: { name?: string; percent?: number }) => `${name || ''}: ${((percent || 0) * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {mockStatusStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ProCard>
          </Col>
        </Row>

        <Row gutter={16} style={{ marginTop: 16 }}>
          <Col span={24}>
            <ProCard title="工单趋势" bordered>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={mockTimeStats}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#8884d8" name="工单数量" />
                </BarChart>
              </ResponsiveContainer>
            </ProCard>
          </Col>
        </Row>
      </ProCard>
    </PageContainer>
  );
};

export default Reports;