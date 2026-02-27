import {
  PageContainer,
  ProCard,
  ProForm,
  ProFormGroup,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProFormUploadButton,
  ProDescriptions
} from '@ant-design/pro-components';
import { message, Alert, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { LeftOutlined } from '@ant-design/icons';
import { ticketTypeOptions } from '../../components/TicketOptions';
import useCurrentUser from '../../hooks/useCurrentUser';
import { useEffect, useState } from 'react';

interface ErrorInfo {
  errorType: string;
  errorMessage: string;
  operationPath: string;
  operationSteps: string;
  dataSnapshot: string;
  browserInfo: string;
  systemEnv: string;
  apiLogs: string;
}

const UserTicketSubmit: React.FC = () => {
  const currentUser = useCurrentUser();
  const [errorInfo, setErrorInfo] = useState<ErrorInfo | null>(null);
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/user/tickets');
  };

  useEffect(() => {
    // 从URL参数或本地存储中获取报错信息
    const urlParams = new URLSearchParams(window.location.search);
    const errorDataStr = urlParams.get('errorData');
    
    if (errorDataStr) {
      try {
        const errorData = JSON.parse(decodeURIComponent(errorDataStr));
        // 验证errorData是否包含必要的字段
        if (errorData.errorMessage && errorData.operationPath) {
          setErrorInfo(errorData);
        } else {
          console.error('报错信息格式不正确，缺少必要字段');
        }
      } catch (e) {
        console.error('解析报错信息失败:', e);
        // 显示错误提示
        message.error('解析报错信息失败，请手动填写工单内容');
      }
    }
  }, []);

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
            <span>提交工单</span>
          </div>
        )
      }}
    >
      <ProCard
        bordered
        extra="用于反馈在使用物流系统过程中遇到的问题或提出的优化建议"
      >
        {errorInfo && (
          <Alert
            message="系统已自动捕获报错信息"
            description="我们已将您遇到的问题信息自动填充到工单中，您可以查看并补充相关细节"
            type="warning"
            showIcon
            style={{ marginBottom: 16 }}
          />
        )}
        <ProForm
          layout="vertical"
          grid
          rowProps={{ gutter: 16 }}
          initialValues={{
            submitterName: currentUser.name,
            orgGroup: currentUser.orgGroup,
            orgCompany: currentUser.orgCompany,
            orgDept: currentUser.orgDept,
            ticketType: errorInfo ? 'bug' : undefined,
            title: errorInfo ? `操作报错：${errorInfo.errorMessage}` : undefined,
            description: errorInfo ? `操作路径：${errorInfo.operationPath}\n操作步骤：${errorInfo.operationSteps}\n错误信息：${errorInfo.errorMessage}\n系统环境：${errorInfo.systemEnv}` : undefined
          }}
          onFinish={async (values) => {
            // 这里对接实际创建工单接口
            console.log('提交工单：', values, 'errorInfo:', errorInfo);
            message.success('工单提交成功');
          }}
        >
          <ProFormGroup title="问题信息">
            <ProFormSelect
              name="ticketType"
              label="问题类型"
              options={ticketTypeOptions}
              rules={[{ required: true, message: '请选择工单类型' }]}
              tooltip="需求：希望系统增加/优化的功能；Bug：使用过程中遇到的异常或错误"
              colProps={{ span: 8 }}
            />
            <ProFormText
              name="title"
              label="问题标题"
              placeholder="例如：运费结算页面加载缓慢 / 订单详情按钮点击无反应"
              rules={[{ required: true, message: '请输入问题标题' }]}
              colProps={{ span: 16 }}
            />
            <ProFormTextArea
              name="description"
              label="问题描述"
              fieldProps={{ rows: 4, maxLength: 500, showCount: true }}
              placeholder="请尽量描述清楚：操作路径、期望结果、实际结果，以及出现问题的大致时间等信息"
              rules={[
                { required: true, message: '请输入问题描述' },
                {
                  min: 10,
                  message: '问题描述不少于 10 个字，便于我们准确理解和处理'
                }
              ]}
              colProps={{ span: 24 }}
            />
          </ProFormGroup>

          {errorInfo && (
            <ProCard title="报错信息（系统自动捕获）" bordered style={{ marginBottom: 16 }}>
              <ProDescriptions
                column={2}
                dataSource={errorInfo}
                columns={[
                  {
                    title: '错误类型',
                    dataIndex: 'errorType'
                  },
                  {
                    title: '错误信息',
                    dataIndex: 'errorMessage'
                  },
                  {
                    title: '操作路径',
                    dataIndex: 'operationPath'
                  },
                  {
                    title: '系统环境',
                    dataIndex: 'systemEnv'
                  }
                ]}
              />
              <div style={{ marginTop: 8 }}>
                <h4>操作步骤</h4>
                <p>{errorInfo.operationSteps}</p>
              </div>
              <div style={{ marginTop: 8 }}>
                <h4>数据快照</h4>
                <p>{errorInfo.dataSnapshot}</p>
              </div>
            </ProCard>
          )}
          <ProFormUploadButton
            name="attachments"
            label="附件上传"
            max={5}
            fieldProps={{
              listType: 'picture-card',
              accept: '.jpg,.jpeg,.png,.gif,.pdf,.doc,.docx,.xls,.xlsx,.txt,.mp4,.mp3',
              showUploadList: {
                showPreviewIcon: true,
                showRemoveIcon: true,
                showDownloadIcon: true
              },
              onPreview: (file: any) => {
                // 预览文件
                console.log('预览文件:', file);
              },
              onDrop: (e) => {
                console.log('文件拖拽上传:', e);
              }
            }}
            extra="可上传系统截图、文档或视频等相关附件，单个文件不超过 100MB，支持拖拽上传"
          />
        </ProForm>
      </ProCard>
    </PageContainer>
  );
};

export default UserTicketSubmit;

