---
order: 1
title:
  zh-CN: 尺寸
  en-US: Size
---

## zh-CN

通过 `size` 设置加载图标的尺寸。

## en-US

Set the size of the loading icon by `size`.

```tsx
import { Spin, Space } from 'arco-design-solid';

const App = () => {
  return (
    <Space size={40}>
      <Spin size={20} />
      <Spin size={30} />
      <Spin size={40} />
    </Space>
  );
};

export default App;
```
