import { onCleanup, ParentComponent, Show, splitProps, useContext } from 'solid-js';
import { CardMetaProps } from './interface';
import { CardContext } from './context';
import cs from '../utils/classNames';

const BASE_PREFIX = 'arco-card-meta';

const Meta: ParentComponent<CardMetaProps> = props => {
  const [local, rest] = splitProps(props, ['class', 'title', 'avatar', 'description']);
  const ctx = useContext(CardContext);
  const unregister = ctx.registerMeta?.();
  onCleanup(() => unregister?.());

  return (
    <div class={cs(BASE_PREFIX, local.class)} {...rest}>
      <Show when={local.title || local.description}>
        <div class={`${BASE_PREFIX}-content`}>
          <Show when={local.title}>
            <div class={`${BASE_PREFIX}-title`}>{local.title}</div>
          </Show>
          <Show when={local.description}>
            <div class={`${BASE_PREFIX}-description`}>{local.description}</div>
          </Show>
        </div>
      </Show>
      <Show when={local.avatar || ctx.actionList?.()}>
        <div
          class={cs(`${BASE_PREFIX}-footer`, {
            [`${BASE_PREFIX}-footer-only-actions`]: !local.avatar,
          })}
        >
          <Show when={local.avatar}>
            <div class={`${BASE_PREFIX}-avatar`}>{local.avatar}</div>
          </Show>
          {ctx.actionList?.()}
        </div>
      </Show>
    </div>
  );
};

export default Meta;
