import { For, JSX, Show } from 'solid-js';
import { IconCheck, IconExclamation } from 'arco-solid-icon';
import { InnerProgressProps } from './interface';
import Tooltip from '../Tooltip';
import { isFunction, isObject } from '../utils';

const defaultStrokeWidth = {
  mini: 4,
  small: 3,
  default: 4,
  large: 4,
};

const defaultWidth = {
  mini: 16,
  small: 48,
  default: 64,
  large: 80,
};

let gradientSeed = 0;

export default function CircleProgress(props: InnerProgressProps) {
  const linearGradientId = `${props.prefixCls}-linear-gradient-${gradientSeed++}`;
  const size = () => props.size || 'default';
  const percent = () => props.percent || 0;
  const isLinearGradient = () => isObject(props.color);
  const width = () => (props.width as number) || defaultWidth[size()];
  const strokeWidth = () =>
    props.strokeWidth || (size() === 'mini' ? width() / 2 : defaultStrokeWidth[size()]);
  const radius = () => (width() - strokeWidth()) / 2;
  const perimeter = () => Math.PI * 2 * radius();
  const center = () => width() / 2;
  const cls = `${props.prefixCls}-circle`;
  const color = () =>
    isLinearGradient() ? `url(#${linearGradientId})` : (props.color as string | undefined);

  const getText = (status: InnerProgressProps['status']): JSX.Element => {
    if (isFunction(props.formatText)) {
      return props.formatText(percent());
    }
    switch (status) {
      case 'success':
        return <IconCheck />;
      case 'error':
        return <IconExclamation />;
      default:
        return `${percent()}%`;
    }
  };

  const circle = () => (
    <div
      class={`${cls}-wrapper`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent()}
      style={{ width: `${width()}px`, height: `${width()}px` }}
    >
      <svg viewBox={`0 0 ${width()} ${width()}`} class={`${cls}-svg`}>
        <Show when={isLinearGradient()}>
          <defs>
            <linearGradient id={linearGradientId} x1="0" y1="1" x2="0" y2="0">
              <For
                each={Object.keys(props.color as object).sort(
                  (a, b) => parseFloat(a) - parseFloat(b)
                )}
              >
                {key => (
                  <stop offset={key} stop-color={(props.color as Record<string, string>)[key]} />
                )}
              </For>
            </linearGradient>
          </defs>
        </Show>
        <circle
          class={`${cls}-mask`}
          fill="none"
          cx={center()}
          cy={center()}
          r={radius()}
          stroke-width={
            props.pathStrokeWidth ||
            (size() === 'mini' ? strokeWidth() : Math.max(2, strokeWidth() - 2))
          }
          style={{ stroke: props.pathStrokeColor }}
        />
        <circle
          class={`${cls}-path`}
          fill="none"
          cx={center()}
          cy={center()}
          r={radius()}
          stroke-width={strokeWidth()}
          style={{
            stroke: color(),
            'stroke-dasharray': `${perimeter()}`,
            'stroke-dashoffset': `${(percent() > 100 ? 100 : 1 - percent() / 100) * perimeter()}`,
          }}
        />
      </svg>
      <Show when={props.showText !== false && size() !== 'mini'}>
        <div class={`${cls}-text`}>{getText(props.status)}</div>
      </Show>
    </div>
  );

  const dom = () => {
    if (size() === 'mini' && props.status === 'success' && props.type === 'circle') {
      return (
        <div
          class={`${cls}-wrapper`}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent()}
          style={{ width: `${width()}px`, height: `${width()}px` }}
        >
          <IconCheck style={{ 'font-size': `${width() - 2}px`, color: color() }} />
        </div>
      );
    }
    return circle();
  };

  return (
    <Show when={size() === 'mini' && props.showText !== false} fallback={dom()}>
      <Tooltip content={<div class={`${cls}-text`}>{getText('normal')}</div>}>{dom()}</Tooltip>
    </Show>
  );
}
