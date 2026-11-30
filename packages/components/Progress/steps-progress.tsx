import { For, Show } from 'solid-js';
import { IconExclamationCircleFill } from 'arco-solid-icon';
import { InnerProgressProps } from './interface';
import cs from '../utils/classNames';
import { isFunction, isString } from '../utils';
import { toPx } from './utils';

export default function StepsProgress(props: InnerProgressProps) {
  const cls = () => `${props.prefixCls}-steps`;
  const strokeWidth = () => props.strokeWidth || (props.size === 'small' ? 8 : 4);
  const steps = () => Array.from({ length: props.steps || 0 }, (_, i) => i);

  const getText = () => {
    if (isFunction(props.formatText)) {
      return props.formatText(props.percent);
    }
    if (props.status === 'error') {
      return (
        <span>
          {props.percent}% <IconExclamationCircleFill />
        </span>
      );
    }
    return `${props.percent}%`;
  };

  return (
    <div class={`${cls()}-wrapper`}>
      <div
        class={`${cls()}-outer`}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={props.percent}
        style={{ height: toPx(strokeWidth()) }}
      >
        <For each={steps()}>
          {index => {
            const isActive = () => props.percent > (100 / (props.steps || 1)) * index;
            return (
              <div
                class={cs(`${cls()}-item`, { [`${cls()}-item-active`]: isActive() })}
                style={{
                  'background-color': isActive()
                    ? isString(props.color)
                      ? props.color
                      : undefined
                    : props.trailColor || undefined,
                }}
              />
            );
          }}
        </For>
      </div>
      <Show when={props.showText !== false}>
        <div class={cs(`${cls()}-text`, { [`${cls()}-text-with-icon`]: props.status })}>
          {getText()}
        </div>
      </Show>
    </div>
  );
}
