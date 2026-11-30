`````
Component / Feedback

# Alert

Display warning information to users when needed.
`````

%%Content%%

## API

### Alert

|Property|Description|Type|DefaultValue|
|---|---|---|---|
|banner|Whether to show as banner|boolean |`-`|
|closable|Whether Alert can be closed|boolean |`-`|
|showIcon|Whether to show icon|boolean |`true`|
|type|Type of Alert|'info' \| 'success' \| 'warning' \| 'error' |`info`|
|action|Custom action item|JSX.Element |`-`|
|closeElement|Custom close button|JSX.Element |`-`|
|content|Alert content|JSX.Element |`-`|
|icon|Custom icon, effective when `showIcon` is `true`|JSX.Element |`-`|
|title|Alert title|JSX.Element |`-`|
|afterClose|Callback when Alert close animation is complete|() => void |`-`|
|onClose|Callback when Alert is closed|(e: MouseEvent) => void |`-`|
|class|Additional css class|string \| string[] |`-`|
|style|Additional style|JSX.CSSProperties |`-`|
