---
order: 2
title:
  zh-CN: 尺寸与状态
  en-US: Size & state
---

## zh-CN

通过 `size` 设置尺寸，`hoverable` 设置可悬浮，`loading` 展示加载状态。

## en-US

Use `size` for size, `hoverable` for hover effect and `loading` for loading state.

```tsx
import { Card, Link, Space, Switch } from 'arco-design-solid';
import { createSignal } from 'solid-js';

const App = () => {
  const [loading, setLoading] = createSignal(false);
  return (
    <Space direction="vertical" size="large">
      <Space>
        <span>Loading</span>
        <Switch checked={loading()} onChange={setLoading} />
      </Space>
      <Space size="large" align="start">
        <Card size="small" style={{ width: '280px' }} title="Small Card" extra={<Link>More</Link>} loading={loading()}>
          Card content
        </Card>
        <Card hoverable style={{ width: '280px' }} title="Hoverable Card" extra={<Link>More</Link>} loading={loading()}>
          Hover me
        </Card>
      </Space>
    </Space>
  );
};

export default App;
```
