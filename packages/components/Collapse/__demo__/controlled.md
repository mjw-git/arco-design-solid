---
order: 5
title:
  zh-CN: 受控模式
  en-US: Controlled
---

## zh-CN

通过 `activeKey` 和 `onChange` 控制展开的面板。

## en-US

Control expanded panels by `activeKey` and `onChange`.

```tsx
import { Collapse, Button, Space } from 'arco-design-solid';
import { createSignal } from 'solid-js';
const CollapseItem = Collapse.Item;

const App = () => {
  const [keys, setKeys] = createSignal(['1']);
  return (
    <Space direction="vertical" style={{ width: '100%', 'max-width': '1180px' }}>
      <Space>
        <Button onClick={() => setKeys(['1', '2', '3'])}>Expand all</Button>
        <Button onClick={() => setKeys([])}>Collapse all</Button>
      </Space>
      <Collapse activeKey={keys()} onChange={(_, keys) => setKeys(keys)}>
        <CollapseItem header="Panel 1" name="1">Content 1</CollapseItem>
        <CollapseItem header="Panel 2" name="2">Content 2</CollapseItem>
        <CollapseItem header="Panel 3" name="3" destroyOnHide>Content 3 (destroyOnHide)</CollapseItem>
      </Collapse>
    </Space>
  );
};

export default App;
```
