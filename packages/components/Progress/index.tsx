import { Component, Match, mergeProps, splitProps, Switch } from 'solid-js';
import { ProgressProps } from './interface';
import LineProgress from './line-progress';
import CircleProgress from './circle-progress';
import StepsProgress from './steps-progress';
import cs from '../utils/classNames';
import { toPx } from './utils';

const BASE_PREFIX = 'arco-progress';

const defaultProps: Partial<ProgressProps> = {
  type: 'line',
  showText: true,
  percent: 0,
  size: 'default',
};

const Progress: Component<ProgressProps> = props => {
  const merged = mergeProps(defaultProps, props) as ProgressProps;
  const [local, inner, rest] = splitProps(
    merged,
    ['class', 'style', 'size', 'width', 'strokeWidth', 'steps', 'percent'],
    [
      'type',
      'animation',
      'status',
      'color',
      'trailColor',
      'showText',
      'formatText',
      'buffer',
      'bufferColor',
    ]
  );

  const type = () => (local.steps && inner.type !== 'circle' ? 'steps' : inner.type);
  const status = () =>
    inner.status ? inner.status : local.percent >= 100 ? 'success' : ('normal' as const);

  const widthStyle = () => {
    if (local.size === 'mini' && type() === 'line') {
      return { width: toPx(local.width || 16), height: toPx(local.width || 16) };
    }
    return { width: toPx(local.width) };
  };

  const innerProps = () => ({
    ...inner,
    size: local.size,
    width: local.width,
    strokeWidth: local.strokeWidth,
    steps: local.steps,
    percent: local.percent,
    prefixCls: BASE_PREFIX,
    status: status(),
  });

  return (
    <div
      class={cs(
        BASE_PREFIX,
        `${BASE_PREFIX}-${type()}`,
        `${BASE_PREFIX}-${local.size}`,
        { [`${BASE_PREFIX}-is-${status()}`]: status() !== 'normal' },
        local.class
      )}
      style={{ ...widthStyle(), ...local.style }}
      {...rest}
    >
      <Switch>
        <Match when={type() === 'steps'}>
          <StepsProgress {...innerProps()} type={type() as any} />
        </Match>
        <Match when={type() === 'circle'}>
          <CircleProgress {...innerProps()} pathStrokeColor={inner.trailColor} />
        </Match>
        <Match when={type() === 'line' && local.size === 'mini'}>
          <CircleProgress
            {...innerProps()}
            pathStrokeColor={inner.trailColor}
            pathStrokeWidth={local.strokeWidth || 4}
            width={typeof local.width === 'number' ? local.width : 16}
            strokeWidth={local.strokeWidth || 4}
          />
        </Match>
        <Match when={type() === 'line'}>
          <LineProgress {...innerProps()} />
        </Match>
      </Switch>
    </div>
  );
};

export default Progress;
