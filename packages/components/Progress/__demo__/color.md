---
order: 4
title:
  zh-CN: 自定义颜色
  en-US: Color
---

## zh-CN

通过 `color` 设置进度条颜色，传入对象时显示渐变色。`trailColor` 设置剩余进度条颜色。

## en-US

Set the color by `color`. A gradient is shown when an object is passed. `trailColor` sets the remaining color.

```tsx
import { Progress, Space } from 'arco-design-solid';

const App = () => {
  return (
    <Space direction="vertical" size="large" style={{ width: '50%' }}>
      <Progress percent={60} color="#C9CDD4" trailColor="#E8FFEA" />
      <Progress percent={80} color={{ '0%': 'rgb(var(--primary-6))', '100%': 'rgb(var(--success-6))' }} />
      <Space size="large">
        <Progress type="circle" percent={70} color={{ '0%': '#14C9C9', '100%': '#165DFF' }} />
        <Progress type="circle" percent={50} color="#F53F3F" trailColor="#FFECE8" />
      </Space>
    </Space>
  );
};

export default App;
```
