import { For } from 'solid-js';

const prefixCls = 'arco-spin-dot';

export default function DotLoading(props: { size?: number }) {
  const sizeStyle = () => (props.size ? `${props.size}px` : undefined);
  return (
    <div
      class={`${prefixCls}-list`}
      style={{
        height: sizeStyle(),
        width: props.size && props.size > 0 ? `${props.size * 7}px` : undefined,
      }}
    >
      <For each={[0, 1, 2, 3, 4]}>
        {() => <div class={prefixCls} style={{ width: sizeStyle(), height: sizeStyle() }} />}
      </For>
    </div>
  );
}
