---
order: 2
title:
  zh-CN: 无边框
  en-US: Borderless
---

## zh-CN

设置 `bordered={false}` 展示无边框样式。

## en-US

Set `bordered={false}` to show borderless style.

```tsx
import { Collapse } from 'arco-design-solid';
const CollapseItem = Collapse.Item;

const App = () => {
  return (
    <Collapse bordered={false} defaultActiveKey={['1']} style={{ 'max-width': '1180px' }}>
      <CollapseItem header="Beijing Toutiao Technology Co., Ltd." name="1">
        Beijing Toutiao Technology Co., Ltd.
      </CollapseItem>
      <CollapseItem header="Introduce" name="2">
        ByteDance's core product, Toutiao ("Headlines"), is a content platform in China and around the world.
      </CollapseItem>
    </Collapse>
  );
};

export default App;
```
