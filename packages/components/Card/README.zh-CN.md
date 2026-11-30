`````
组件 / 数据展示

# 卡片 Card

将信息分类后分标题、详情等区域聚合展现，一般作为简洁介绍或者信息的大盘和入口。
`````

%%Content%%

## API

### Card

|参数名|描述|类型|默认值|
|---|---|---|---|
|bordered|是否有边框|boolean |`true`|
|hoverable|是否可悬浮|boolean |`-`|
|loading|是否为加载中|boolean |`-`|
|size|卡片尺寸|'default' \| 'small' |`default`|
|cover|卡片封面|JSX.Element |`-`|
|extra|卡片右上角的操作区域|JSX.Element |`-`|
|title|卡片标题|JSX.Element |`-`|
|actions|卡片底部的操作组|JSX.Element[] |`-`|
|bodyStyle|内容区域自定义样式|JSX.CSSProperties |`-`|
|headerStyle|自定义标题区域样式|JSX.CSSProperties |`-`|
|class|节点类名|string \| string[] |`-`|
|style|节点样式|JSX.CSSProperties |`-`|

### Card.Meta

|参数名|描述|类型|默认值|
|---|---|---|---|
|avatar|头像|JSX.Element |`-`|
|description|描述|JSX.Element |`-`|
|title|标题|JSX.Element |`-`|
|class|节点类名|string \| string[] |`-`|
|style|节点样式|JSX.CSSProperties |`-`|

### Card.Grid

|参数名|描述|类型|默认值|
|---|---|---|---|
|hoverable|是否可以悬浮|boolean |`-`|
|class|节点类名|string \| string[] |`-`|
|style|节点样式|JSX.CSSProperties |`-`|
