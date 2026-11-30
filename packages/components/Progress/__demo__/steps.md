---
order: 3
title:
  zh-CN: 步骤进度条
  en-US: Steps
---

## zh-CN

设置 `steps` 展示步骤进度条。

## en-US

Set `steps` to show step progress.

```tsx
import { Progress, Space } from 'arco-design-solid';

const App = () => {
  return (
    <Space direction="vertical" style={{ width: '50%' }}>
      <Progress steps={3} percent={30} />
      <Progress steps={5} percent={60} status="warning" />
      <Progress steps={5} size="small" percent={100} />
    </Space>
  );
};

export default App;
```
