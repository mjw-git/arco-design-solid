`````
组件 / 反馈

# 进度条 Progress

给予用户当前系统执行中任务运行状态的反馈，多用于运行一段时间的场景，有效减轻用户在等待中产生的焦虑感。
`````

%%Content%%

## API

### Progress

|参数名|描述|类型|默认值|
|---|---|---|---|
|animation|动画效果，仅在 `type=line` 时可用|boolean |`-`|
|buffer|加载中的进度条是否显示缓冲区。仅对 `type=line` 且加载中的进度条有效。|boolean |`-`|
|showText|是否展示文本|boolean |`true`|
|percent|百分比|number |`0`|
|steps|显示步骤进度条|number |`-`|
|strokeWidth|进度条线的宽度|number |`-`|
|trailColor|剩余进度条颜色。|string |`-`|
|size|不同尺寸的进度条|'small' \| 'default' \| 'mini' \| 'large' |`default`|
|status|进度条状态|'success' \| 'error' \| 'normal' \| 'warning' |`-`|
|type|进度条类型|'line' \| 'circle' |`line`|
|bufferColor|缓冲区的颜色|string \| { [key: string]: string } |`-`|
|color|进度条颜色，优先级高于 `status`。传入对象时，会显示渐变色进度条。|string \| { [key: string]: string } |`-`|
|width|进度条的宽度。`circle` 类型的进度条仅支持数字类型的`width`|string \| number |`-`|
|formatText|进度条文本函数|(percent: number) => JSX.Element |`-`|
|class|节点类名|string \| string[] |`-`|
|style|节点样式|JSX.CSSProperties |`-`|
