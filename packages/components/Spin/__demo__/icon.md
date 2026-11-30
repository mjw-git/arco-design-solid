---
order: 4
title:
  zh-CN: 自定义图标
  en-US: Custom icon
---

## zh-CN

通过 `icon` 设置自定义图标，会自动旋转；`element` 设置自定义元素，不会旋转。

## en-US

Use `icon` for a custom icon which rotates automatically; `element` for a custom element without rotation.

```tsx
import { Spin, Space } from 'arco-design-solid';
import { IconStar } from 'arco-solid-icon';

const App = () => {
  return (
    <Space size={40}>
      <Spin icon={<IconStar />} size={24} />
      <Spin element={<span style={{ color: 'rgb(var(--primary-6))' }}>Loading</span>} />
    </Space>
  );
};

export default App;
```
