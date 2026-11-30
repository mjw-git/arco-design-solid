---
order: 3
title:
  zh-CN: 封面与操作
  en-US: Meta
---

## zh-CN

使用 `Card.Meta` 配合 `cover` 和 `actions` 支持更灵活的内容。

## en-US

Use `Card.Meta` with `cover` and `actions` for more flexible content.

```tsx
import { Card, Avatar, Typography } from 'arco-design-solid';
import { IconEdit, IconStar, IconDelete } from 'arco-solid-icon';
const { Meta } = Card;

const App = () => {
  return (
    <Card
      style={{ width: '360px' }}
      cover={
        <div style={{ height: '204px', overflow: 'hidden' }}>
          <img
            style={{ width: '100%', transform: 'translateY(-20px)' }}
            alt="dessert"
            src="https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/a20012a2d4d5b9db43dfc6a01fe508c0.png~tplv-uwbnlip3yd-webp.webp"
          />
        </div>
      }
      actions={[
        <span class="icon-hover"><IconStar /></span>,
        <span class="icon-hover"><IconEdit /></span>,
        <span class="icon-hover"><IconDelete /></span>,
      ]}
    >
      <Meta
        avatar={
          <div style={{ display: 'flex', 'align-items': 'center', color: '#1D2129' }}>
            <Avatar size={24} style={{ 'margin-right': '8px' }}>A</Avatar>
            <Typography.Text>Username</Typography.Text>
          </div>
        }
        title="Card Title"
        description="This is the description"
      />
    </Card>
  );
};

export default App;
```

```css
.icon-hover {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.1s;
}
.icon-hover:hover {
  background-color: rgb(var(--gray-2));
}
```
