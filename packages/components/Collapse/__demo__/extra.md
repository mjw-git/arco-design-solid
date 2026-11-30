---
order: 4
title:
  zh-CN: 额外节点
  en-US: Extra
---

## zh-CN

通过 `extra` 在面板头部右侧添加额外节点；`triggerRegion` 设置可触发折叠的区域。

## en-US

Use `extra` to add an extra node on the right side of the header; `triggerRegion` sets the region that can trigger collapse.

```tsx
import { Collapse, Link } from 'arco-design-solid';
const CollapseItem = Collapse.Item;

const App = () => {
  return (
    <Collapse triggerRegion="header" defaultActiveKey={['1']} style={{ 'max-width': '1180px' }}>
      <CollapseItem header="Only header triggers collapse" name="1" extra={<Link>Edit</Link>}>
        Beijing Toutiao Technology Co., Ltd.
      </CollapseItem>
      <CollapseItem header="Introduce" name="2" extra={<Link>Edit</Link>}>
        ByteDance's core product, Toutiao ("Headlines").
      </CollapseItem>
    </Collapse>
  );
};

export default App;
```
