---
order: 1
title:
  zh-CN: 环形进度条
  en-US: Circle
---

## zh-CN

设置 `type="circle"` 展示环形进度条。

## en-US

Set `type="circle"` to show circle progress.

```tsx
import { Progress, Space } from 'arco-design-solid';

const App = () => {
  return (
    <Space size="large">
      <Progress type="circle" percent={30} />
      <Progress type="circle" percent={30} status="warning" />
      <Progress type="circle" percent={50} status="error" />
      <Progress type="circle" percent={100} />
    </Space>
  );
};

export default App;
```
