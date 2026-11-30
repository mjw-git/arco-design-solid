import {
  children as resolveChildren,
  createEffect,
  createSignal,
  JSX,
  on,
  onCleanup,
  ParentComponent,
  Show,
  splitProps,
} from 'solid-js';
import debounce from 'lodash/debounce';
import { IconLoading } from 'arco-solid-icon';
import { SpinProps } from './interface';
import DotLoading from './dot-loading';
import cs from '../utils/classNames';

const BASE_PREFIX = 'arco-spin';

const Spin: ParentComponent<SpinProps> = props => {
  const [local, rest] = splitProps(props, [
    'class',
    'children',
    'loading',
    'size',
    'icon',
    'element',
    'tip',
    'dot',
    'delay',
    'block',
  ]);

  const [delayedLoading, setDelayedLoading] = createSignal(local.delay ? false : local.loading);
  const debouncedSetLoading = debounce((value?: boolean) => setDelayedLoading(value), local.delay);
  createEffect(
    on(
      () => local.loading,
      value => {
        if (!local.delay) return;
        if (value) {
          debouncedSetLoading(value);
        } else {
          debouncedSetLoading.cancel();
          setDelayedLoading(false);
        }
      }
    )
  );
  onCleanup(() => debouncedSetLoading.cancel());

  const usedLoading = () => (local.delay ? delayedLoading() : local.loading);
  const resolved = resolveChildren(() => local.children);
  const hasChildren = () => resolved.toArray().length > 0;
  const fontSize = () => (local.size ? `${local.size}px` : undefined);

  const renderIcon = () => {
    const icon = local.icon as unknown;
    if (icon instanceof Element) {
      icon.classList.add('arco-icon-loading');
      if (local.size) {
        (icon as HTMLElement).style.fontSize = fontSize() as string;
      }
      return icon as JSX.Element;
    }
    if (local.element) {
      return local.element;
    }
    if (local.dot) {
      return <DotLoading size={local.size} />;
    }
    return <IconLoading style={{ 'font-size': fontSize() }} />;
  };

  const loadingIcon = () => (
    <>
      <span class={`${BASE_PREFIX}-icon`}>{renderIcon()}</span>
      <Show when={local.tip}>
        <div class={`${BASE_PREFIX}-tip`}>{local.tip}</div>
      </Show>
    </>
  );

  return (
    <div
      class={cs(
        BASE_PREFIX,
        {
          [`${BASE_PREFIX}-block`]: local.block,
          [`${BASE_PREFIX}-loading`]: usedLoading(),
          [`${BASE_PREFIX}-with-tip`]: local.tip && !hasChildren(),
        },
        local.class
      )}
      {...rest}
    >
      <Show when={hasChildren()} fallback={loadingIcon()}>
        <div class={`${BASE_PREFIX}-children`}>{resolved()}</div>
        <Show when={usedLoading()}>
          <div class={`${BASE_PREFIX}-loading-layer`} style={{ 'font-size': fontSize() }}>
            <span class={`${BASE_PREFIX}-loading-layer-inner`}>{loadingIcon()}</span>
          </div>
        </Show>
      </Show>
    </div>
  );
};

export default Spin;
