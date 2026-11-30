---
order: 3
title:
  zh-CN: 点类型指示符
  en-US: Dot
---

## zh-CN

设置 `dot` 使用点类型的加载动画。

## en-US

Set `dot` to use dot type animation.

```tsx
import { Spin, Space } from 'arco-design-solid';

const App = () => {
  return (
    <Space size={40}>
      <Spin dot />
      <Spin dot size={12} />
      <Spin dot tip="Loading..." />
    </Space>
  );
};

export default App;
```
