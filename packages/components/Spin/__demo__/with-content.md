---
order: 5
title:
  zh-CN: 容器
  en-US: Container
---

## zh-CN

可以给任意元素添加加载状态。设置 `delay` 可延迟显示加载效果，防止闪烁。

## en-US

Add loading state to any element. Set `delay` to postpone the loading state to avoid flashing.

```tsx
import { Spin, Switch, Space, Card } from 'arco-design-solid';
import { createSignal } from 'solid-js';

const App = () => {
  const [loading, setLoading] = createSignal(true);
  return (
    <Space direction="vertical" size="large">
      <Space>
        <span>Loading</span>
        <Switch checked={loading()} onChange={setLoading} />
      </Space>
      <Spin loading={loading()} delay={300} tip="Loading..." style={{ display: 'block' }}>
        <Card title="Card title" style={{ width: '360px' }}>
          Arco Design Solid is a comprehensive Solid UI components library based on the Arco Design system.
        </Card>
      </Spin>
    </Space>
  );
};

export default App;
```
