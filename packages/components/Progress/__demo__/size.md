---
order: 2
title:
  zh-CN: 不同尺寸
  en-US: Size
---

## zh-CN

通过 `size` 设置进度条的尺寸。

## en-US

Set the size of progress by `size`.

```tsx
import { Progress, Space } from 'arco-design-solid';

const App = () => {
  return (
    <Space direction="vertical" size="large" style={{ width: '50%' }}>
      <Progress size="small" percent={40} />
      <Progress percent={50} />
      <Progress size="large" percent={60} />
      <Space size="large">
        <Progress type="circle" size="mini" percent={30} />
        <Progress type="circle" size="mini" status="warning" percent={50} />
        <Progress type="circle" size="mini" status="error" percent={70} />
        <Progress type="circle" size="mini" percent={100} />
        <Progress size="mini" percent={60} />
      </Space>
      <Space size="large">
        <Progress type="circle" size="small" percent={40} />
        <Progress type="circle" percent={50} />
        <Progress type="circle" size="large" percent={60} />
      </Space>
    </Space>
  );
};

export default App;
```
