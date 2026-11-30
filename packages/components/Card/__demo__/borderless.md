---
order: 1
title:
  zh-CN: 无边框卡片
  en-US: Borderless
---

## zh-CN

设置 `bordered={false}` 去除边框，适用于灰色背景。

## en-US

Set `bordered={false}` to remove the border, suitable for gray backgrounds.

```tsx
import { Card, Link } from 'arco-design-solid';

const App = () => {
  return (
    <div style={{ padding: '20px', background: 'var(--color-fill-2)' }}>
      <Card style={{ width: '360px' }} title="Arco Card" bordered={false} extra={<Link>More</Link>}>
        ByteDance's core product, Toutiao ("Headlines"), is a content platform in China and around
        the world.
      </Card>
    </div>
  );
};

export default App;
```
