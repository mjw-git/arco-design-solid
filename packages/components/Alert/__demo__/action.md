---
order: 4
title:
  zh-CN: 操作项
  en-US: Action
---

## zh-CN

通过 `action` 自定义操作项。

## en-US

Customize action items through `action`.

```tsx
import { Alert, Button, Space } from 'arco-design-solid';

const App = () => {
  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Alert
        type="success"
        content="Success Tips"
        action={
          <Button size="mini" type="primary">
            Detail
          </Button>
        }
        closable
      />
      <Alert
        type="info"
        title="Info"
        content="Info Content"
        action={
          <Button size="mini" type="primary">
            Detail
          </Button>
        }
      />
    </Space>
  );
};

export default App;
```
