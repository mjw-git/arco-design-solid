---
order: 3
title:
  zh-CN: 图标
  en-US: Icon
---

## zh-CN

通过 `showIcon` 控制是否展示图标，`icon` 可自定义图标。

## en-US

Use `showIcon` to control whether to show icon, and `icon` to customize it.

```tsx
import { Alert, Space } from 'arco-design-solid';
import { IconStar } from 'arco-solid-icon';

const App = () => {
  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Alert showIcon={false} type="info" content="Alert without icon" />
      <Alert icon={<IconStar />} type="success" content="Alert with custom icon" />
    </Space>
  );
};

export default App;
```
