`````
Component / Feedback

# Spin

Used for the loading state of the page and blocks. Proper loading animations can effectively relieve users while waiting for asynchronous data or rendering.
`````

%%Content%%

## API

### Spin

|Property|Description|Type|DefaultValue|
|---|---|---|---|
|block|Whether it is a block-level element|boolean |`-`|
|dot|Whether to use dot type animation|boolean |`-`|
|loading|Whether it is loading state (Only works when `Spin` has children)|boolean |`-`|
|delay|Specifies a delay(ms) for loading state|number |`-`|
|size|The size of loading icon|number |`-`|
|element|Custom element, non-icon, without rotation effect. Can be used to set as a gif image, etc.|JSX.Element |`-`|
|icon|Custom icon, will rotate automatically|JSX.Element |`-`|
|tip|Loading text|JSX.Element |`-`|
|class|Additional css class|string \| string[] |`-`|
|style|Additional style|JSX.CSSProperties |`-`|
