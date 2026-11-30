---
order: 0
title:
  zh-CN: 基础用法
  en-US: Basic
---

## zh-CN

可以同时展开多个面板，`defaultActiveKey` 设置默认展开的面板。

## en-US

Multiple panels can be expanded at the same time. `defaultActiveKey` sets the initially expanded panels.

```tsx
import { Collapse, Divider } from 'arco-design-solid';
const CollapseItem = Collapse.Item;

const App = () => {
  return (
    <Collapse defaultActiveKey={['1', '2']} style={{ 'max-width': '1180px' }}>
      <CollapseItem header="Beijing Toutiao Technology Co., Ltd." name="1">
        Beijing Toutiao Technology Co., Ltd.
        <Divider style={{ margin: '8px 0' }} />
        Beijing Toutiao Technology Co., Ltd.
      </CollapseItem>
      <CollapseItem header="Introduce" name="2" disabled>
        ByteDance's core product, Toutiao ("Headlines"), is a content platform in China and around the world.
      </CollapseItem>
      <CollapseItem header="The Underlying AI Technology" name="3">
        In 2017, we launched TikTok, a short-form video app, in international markets.
      </CollapseItem>
    </Collapse>
  );
};

export default App;
```
