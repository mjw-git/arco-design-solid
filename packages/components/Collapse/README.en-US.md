`````
Component / Data Display

# Collapse

A content area that can be collapsed / expanded.
`````

%%Content%%

## API

### Collapse

|Property|Description|Type|DefaultValue|
|---|---|---|---|
|accordion|Whether to use accordion mode|boolean |`-`|
|bordered|Whether to render with border|boolean |`true`|
|destroyOnHide|Whether to destroy collapsed panels|boolean |`-`|
|lazyload|If `true`, hidden panels are not rendered on mount|boolean |`true`|
|expandIconPosition|Position of the expand icon|'left' \| 'right' |`left`|
|triggerRegion|Region that can trigger collapse|'header' \| 'icon' |`-`|
|expandIcon|Custom expand icon|JSX.Element |`-`|
|activeKey|Currently active panel|string \| string[] |`-`|
|defaultActiveKey|Initial active panel|string \| string[] |`-`|
|onChange|Callback when the active panels change|(key: string, keys: string[], e: Event) => void |`-`|
|class|Additional css class|string \| string[] |`-`|
|style|Additional style|JSX.CSSProperties |`-`|

### Collapse.Item

|Property|Description|Type|DefaultValue|
|---|---|---|---|
|name|Unique key of the panel, corresponding to `activeKey`|string |`(Required)`|
|destroyOnHide|Whether to destroy the content when collapsed. Higher priority than `destroyOnHide` of `Collapse`|boolean |`-`|
|disabled|Whether the panel is disabled|boolean |`-`|
|showExpandIcon|Whether to show the expand icon|boolean |`true`|
|expandIcon|Custom expand icon|JSX.Element |`-`|
|extra|Extra element in the header|JSX.Element |`-`|
|header|Header content of the panel|JSX.Element |`-`|
|contentStyle|Additional style of the content area|JSX.CSSProperties |`-`|
|class|Additional css class|string \| string[] |`-`|
|style|Additional style|JSX.CSSProperties |`-`|
