---
order: 1
title:
  zh-CN: 不同类型
  en-US: Type
---

## zh-CN

警告提示的类型有 4 种：`info`、`success`、`warning`、`error`。

## en-US

There are 4 types of Alert: `info`, `success`, `warning`, `error`.

```tsx
import { Alert, Grid } from 'arco-design-solid';
const Row = Grid.Row;
const Col = Grid.Col;

const App = () => {
  return (
    <Row gutter={40}>
      <Col span={12}>
        <Alert style={{ 'margin-bottom': '20px' }} type="info" content="This is an info alert" />
        <Alert style={{ 'margin-bottom': '20px' }} type="success" content="This is an success alert" />
        <Alert style={{ 'margin-bottom': '20px' }} type="warning" content="This is an warning alert" />
        <Alert type="error" content="This is an error alert" />
      </Col>
      <Col span={12}>
        <Alert style={{ 'margin-bottom': '20px' }} type="info" title="Info" content="ContentContentContentContentContent" />
        <Alert style={{ 'margin-bottom': '20px' }} type="success" title="Success" content="ContentContentContentContentContent" />
        <Alert style={{ 'margin-bottom': '20px' }} type="warning" title="Warning" content="ContentContentContentContentContent" />
        <Alert type="error" title="Error" content="ContentContentContentContentContent" />
      </Col>
    </Row>
  );
};

export default App;
```
