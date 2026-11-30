---
order: 1
title:
  zh-CN: 手风琴模式
  en-US: Accordion
---

## zh-CN

设置 `accordion` 开启手风琴模式，每次只能展开一个面板。

## en-US

Set `accordion` to enable accordion mode, only one panel can be expanded at a time.

```tsx
import { Collapse } from 'arco-design-solid';
const CollapseItem = Collapse.Item;

const App = () => {
  return (
    <Collapse accordion defaultActiveKey="1" style={{ 'max-width': '1180px' }}>
      <CollapseItem header="Beijing Toutiao Technology Co., Ltd." name="1">
        Beijing Toutiao Technology Co., Ltd.
      </CollapseItem>
      <CollapseItem header="Introduce" name="2">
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
