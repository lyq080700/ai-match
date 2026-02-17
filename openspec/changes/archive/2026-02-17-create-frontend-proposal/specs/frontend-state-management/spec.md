## ADDED Requirements

### Requirement: 客户端状态管理
系统必须使用 Zustand 管理客户端全局状态，如用户登录信息、主题设置、UI 状态等。

#### Scenario: 创建 Zustand store
- **WHEN** 需要创建全局状态
- **THEN** 使用 create 方法创建 Zustand store，并导出类型化的 hook

### Requirement: 状态持久化
客户端状态必须支持持久化，刷新页面后状态不丢失，使用 zustand 的 persist 中间件。

#### Scenario: 状态持久化
- **WHEN** 用户刷新页面
- **THEN** 之前保存的状态自动恢复

### Requirement: 服务端状态管理
系统必须使用 React Query 管理服务端数据获取、缓存和同步。

#### Scenario: 数据获取
- **WHEN** 组件需要获取服务端数据
- **THEN** 使用 useQuery hook，自动处理加载状态、缓存和错误

#### Scenario: 数据更新
- **WHEN** 用户执行写操作
- **THEN** 使用 useMutation hook，自动处理乐观更新和缓存失效
