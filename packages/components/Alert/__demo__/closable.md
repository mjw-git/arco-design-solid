---
order: 2
title:
  zh-CN: 可关闭
  en-US: Closable
---

## zh-CN

设置 `closable` 可开启关闭按钮，可通过 `closeElement` 自定义关闭元素。

## en-US

Set `closable` to show the close button. Use `closeElement` to customize the close element.

```tsx
import { Alert, Space } from 'arco-design-solid';

const App = () => {
  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <Alert closable type="info" content="This is an info alert" />
      <Alert closable type="success" title="Success" content="This is an success alert" />
      <Alert closable closeElement="Close" type="warning" content="This is an warning alert" />
      <Alert
        closable
        type="error"
        content="This is an error alert"
        onClose={() => console.log('close')}
        afterClose={() => console.log('afterClose')}
      />
    </Space>
  );
};

export default App;
```
