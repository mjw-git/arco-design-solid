---
order: 5
title:
  zh-CN: 动态展示
  en-US: Dynamic
---

## zh-CN

进度条会随 `percent` 动态变化，`animation` 开启加载动画，`buffer` 显示缓冲区。

## en-US

Progress changes with `percent`. `animation` enables the loading animation and `buffer` shows the buffer.

```tsx
import { Progress, Button, Space } from 'arco-design-solid';
import { createSignal } from 'solid-js';

const App = () => {
  const [percent, setPercent] = createSignal(30);
  return (
    <Space direction="vertical" size="large" style={{ width: '50%' }}>
      <Progress percent={percent()} animation buffer />
      <Progress type="circle" percent={percent()} />
      <Space>
        <Button onClick={() => setPercent(p => Math.max(0, p - 10))}>-</Button>
        <Button onClick={() => setPercent(p => Math.min(100, p + 10))}>+</Button>
      </Space>
    </Space>
  );
};

export default App;
```
