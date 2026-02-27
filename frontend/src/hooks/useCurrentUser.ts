// 模拟当前登录用户信息，后续接入真实登录态时可替换为从上下文/接口获取
export interface CurrentUser {
  name: string;
  orgGroup: string;
  orgCompany: string;
  orgDept: string;
}

const useCurrentUser = (): CurrentUser => {
  // TODO: 接入真实的用户信息来源（如全局状态、JWT 解码、接口等）
  return {
    name: 'Demo',
    orgGroup: 'XX集团',
    orgCompany: 'XX物流有限公司',
    orgDept: '运营部'
  };
};

export default useCurrentUser;

