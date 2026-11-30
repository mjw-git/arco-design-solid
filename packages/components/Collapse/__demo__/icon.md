---
order: 3
title:
  zh-CN: 自定义图标
  en-US: Custom icon
---

## zh-CN

通过 `expandIcon` 自定义展开图标，`expandIconPosition` 设置图标位置，`showExpandIcon` 控制是否显示图标。

## en-US

Use `expandIcon` to customize the icon, `expandIconPosition` for its position and `showExpandIcon` to toggle it.

```tsx
import { Collapse, Space } from 'arco-design-solid';
import { IconPlus } from 'arco-solid-icon';
const CollapseItem = Collapse.Item;

const App = () => {
  return (
    <Space direction="vertical" size="large" style={{ width: '100%', 'max-width': '1180px' }}>
      <Collapse expandIcon={<IconPlus />} defaultActiveKey={['1']}>
        <CollapseItem header="Custom expand icon" name="1">
          Beijing Toutiao Technology Co., Ltd.
        </CollapseItem>
        <CollapseItem header="Hide expand icon" name="2" showExpandIcon={false}>
          ByteDance's core product, Toutiao ("Headlines").
        </CollapseItem>
      </Collapse>
      <Collapse expandIconPosition="right" defaultActiveKey={['1']}>
        <CollapseItem header="Icon on the right" name="1">
          Beijing Toutiao Technology Co., Ltd.
        </CollapseItem>
        <CollapseItem header="Introduce" name="2">
          ByteDance's core product, Toutiao ("Headlines").
        </CollapseItem>
      </Collapse>
    </Space>
  );
};

export default App;
```
