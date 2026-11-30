`````
Component / Feedback

# Progress

Give users feedback on the status of tasks being executed, mostly used in scenarios that take a while, effectively reducing anxiety while waiting.
`````

%%Content%%

## API

### Progress

|Property|Description|Type|DefaultValue|
|---|---|---|---|
|animation|Animation effect, only available when `type=line`|boolean |`-`|
|buffer|Whether to show buffer. Only works for `type=line` progress that is loading.|boolean |`-`|
|showText|Whether to display text|boolean |`true`|
|percent|Percentage|number |`0`|
|steps|Display step progress bar|number |`-`|
|strokeWidth|Width of the progress line|number |`-`|
|trailColor|Color of the remaining progress bar|string |`-`|
|size|Size of progress|'small' \| 'default' \| 'mini' \| 'large' |`default`|
|status|Status of progress|'success' \| 'error' \| 'normal' \| 'warning' |`-`|
|type|Type of progress|'line' \| 'circle' |`line`|
|bufferColor|Color of buffer|string \| { [key: string]: string } |`-`|
|color|Color of progress bar. Higher priority than `status`. A gradient bar is displayed when an object is passed.|string \| { [key: string]: string } |`-`|
|width|Width of the progress bar. `circle` progress only supports numeric `width`|string \| number |`-`|
|formatText|Text formatting function|(percent: number) => JSX.Element |`-`|
|class|Additional css class|string \| string[] |`-`|
|style|Additional style|JSX.CSSProperties |`-`|
