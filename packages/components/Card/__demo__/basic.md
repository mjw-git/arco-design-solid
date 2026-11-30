---
order: 0
title:
  zh-CN: 基础卡片
  en-US: Basic
---

## zh-CN

基础卡片，包含标题、内容和操作区域。

## en-US

Basic card with title, content and extra area.

```tsx
import { Card, Link } from 'arco-design-solid';

const App = () => {
  return (
    <Card style={{ width: '360px' }} title="Arco Card" extra={<Link>More</Link>}>
      ByteDance's core product, Toutiao ("Headlines"), is a content platform in China and around
      the world. Toutiao started out as a news recommendation engine and gradually evolved into a
      platform delivering content in various formats.
    </Card>
  );
};

export default App;
```
