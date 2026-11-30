---
order: 4
title:
  zh-CN: 网格型内嵌卡片
  en-US: Grid
---

## zh-CN

使用 `Card.Grid` 实现网格型卡片。

## en-US

Use `Card.Grid` to build a grid card.

```tsx
import { Card } from 'arco-design-solid';
import { For } from 'solid-js';

const App = () => {
  return (
    <Card bordered={false} style={{ width: '100%' }}>
      <For each={new Array(7).fill(null)}>
        {(_, index) => {
          const hoverable = index() % 2 === 0;
          return (
            <Card.Grid hoverable={hoverable} style={{ width: '25%' }}>
              <Card class="card-demo-in-grid" style={{ width: '100%' }} title="Arco Card" bordered={false}>
                {hoverable ? 'Card allow to hover' : 'Card content'}
              </Card>
            </Card.Grid>
          );
        }}
      </For>
    </Card>
  );
};

export default App;
```
