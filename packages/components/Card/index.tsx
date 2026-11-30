import { createSignal, For, mergeProps, ParentComponent, Show, splitProps } from 'solid-js';
import { CardProps } from './interface';
import { CardContext } from './context';
import Meta from './meta';
import Grid from './grid';
import Spin from '../Spin';
import cs from '../utils/classNames';

const BASE_PREFIX = 'arco-card';

const defaultProps: CardProps = {
  size: 'default',
  bordered: true,
};

const createCounter = () => {
  const [count, setCount] = createSignal(0);
  const register = () => {
    setCount(c => c + 1);
    return () => setCount(c => c - 1);
  };
  return [() => count() > 0, register] as const;
};

const Card: ParentComponent<CardProps> & { Meta: typeof Meta; Grid: typeof Grid } = props => {
  const merged = mergeProps(defaultProps, props);
  const [local, rest] = splitProps(merged, [
    'class',
    'children',
    'bordered',
    'loading',
    'hoverable',
    'size',
    'title',
    'extra',
    'cover',
    'actions',
    'headerStyle',
    'bodyStyle',
  ]);
  const [containMeta, registerMeta] = createCounter();
  const [containGrid, registerGrid] = createCounter();

  const actionList = () =>
    local.actions && local.actions.length ? (
      <div class={`${BASE_PREFIX}-actions`}>
        <div class={`${BASE_PREFIX}-actions-right`}>
          <For each={local.actions}>
            {action => <span class={`${BASE_PREFIX}-actions-item`}>{action}</span>}
          </For>
        </div>
      </div>
    ) : null;

  return (
    <CardContext.Provider value={{ actionList, registerMeta, registerGrid }}>
      <div
        class={cs(
          BASE_PREFIX,
          `${BASE_PREFIX}-size-${local.size}`,
          {
            [`${BASE_PREFIX}-loading`]: local.loading,
            [`${BASE_PREFIX}-bordered`]: local.bordered,
            [`${BASE_PREFIX}-hoverable`]: local.hoverable,
            [`${BASE_PREFIX}-contain-grid`]: containGrid(),
          },
          local.class
        )}
        {...rest}
      >
        <Show when={local.title || local.extra}>
          <div
            class={cs(`${BASE_PREFIX}-header`, {
              [`${BASE_PREFIX}-header-no-title`]: !local.title,
            })}
            style={local.headerStyle}
          >
            <Show when={local.title}>
              <div class={`${BASE_PREFIX}-header-title`}>{local.title}</div>
            </Show>
            <Show when={local.extra}>
              <div class={`${BASE_PREFIX}-header-extra`}>{local.extra}</div>
            </Show>
          </div>
        </Show>
        <Show when={local.cover}>
          <div class={`${BASE_PREFIX}-cover`}>{local.cover}</div>
        </Show>
        <div class={`${BASE_PREFIX}-body`} style={local.bodyStyle}>
          <Show when={!local.loading} fallback={<Spin />}>
            {local.children}
          </Show>
          <Show when={!containMeta()}>{actionList()}</Show>
        </div>
      </div>
    </CardContext.Provider>
  );
};

Card.Meta = Meta;
Card.Grid = Grid;

export default Card;
