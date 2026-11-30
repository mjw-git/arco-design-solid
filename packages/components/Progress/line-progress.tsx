import { JSX, Show } from 'solid-js';
import { IconExclamationCircleFill } from 'arco-solid-icon';
import { InnerProgressProps } from './interface';
import cs from '../utils/classNames';
import { isFunction, isObject } from '../utils';
import { toPx } from './utils';

const getBackground = (
  color?: string | { [key: string]: string },
  percent?: number
): JSX.CSSProperties => {
  if (isObject(color)) {
    const val = Object.keys(color)
      .map(key => `${color[key]} ${key}`)
      .join(',');
    return {
      'background-image': `linear-gradient(to right, ${val})`,
      ...(percent ? { 'background-size': `${(100 * 100) / percent}%` } : {}),
    };
  }
  return { 'background-color': color };
};

const defaultStrokeWidth = {
  small: 3,
  default: 4,
  large: 8,
  mini: 4,
};

export default function LineProgress(props: InnerProgressProps) {
  const cls = () => `${props.prefixCls}-${props.type}`;
  const strokeWidth = () => props.strokeWidth || defaultStrokeWidth[props.size || 'default'];
  const isFinish = () =>
    props.status === 'success' || props.status === 'error' || props.percent >= 100;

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
        style={{ height: toPx(strokeWidth()), 'background-color': props.trailColor }}
      >
        <Show when={props.buffer && !isFinish()}>
          <div
            class={`${cls()}-inner-buffer`}
            style={{
              width: `${props.percent > 0 ? props.percent + 10 : 0}%`,
              ...getBackground(props.bufferColor),
            }}
          />
        </Show>
        <div
          class={cs(`${cls()}-inner`, { [`${cls()}-inner-animate`]: props.animation })}
          style={{ width: `${props.percent}%`, ...getBackground(props.color, props.percent) }}
        />
      </div>
      <Show when={props.showText !== false}>
        <div class={cs(`${cls()}-text`, { [`${cls()}-text-with-icon`]: props.status })}>
          {getText()}
        </div>
      </Show>
    </div>
  );
}
