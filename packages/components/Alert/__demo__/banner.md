---
order: 5
title:
  zh-CN: 顶部公告
  en-US: Banner
---

## zh-CN

设置 `banner` 将警告提示作为顶部公告使用，去除边框和圆角。

## en-US

Set `banner` to use Alert as a top banner, without border and radius.

```tsx
import { Alert, Space } from 'arco-design-solid';

const App = () => {
  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Alert banner type="info" showIcon content="General text" />
      <Alert banner type="warning" closable content="General text" />
    </Space>
  );
};

export default App;
```
