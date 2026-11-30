---
order: 0
title:
  zh-CN: 基础用法
  en-US: Basic
---

## zh-CN

基础的进度条。

## en-US

Basic progress bar.

```tsx
import { Progress, Space } from 'arco-design-solid';

const App = () => {
  return (
    <Space direction="vertical" style={{ width: '50%' }}>
      <Progress percent={30} />
      <Progress percent={30} status="warning" />
      <Progress percent={50} status="error" />
      <Progress percent={100} />
      <Progress percent={80} showText={false} />
    </Space>
  );
};

export default App;
```
