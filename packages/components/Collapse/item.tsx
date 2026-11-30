import {
  createEffect,
  createMemo,
  createSignal,
  on,
  ParentComponent,
  Show,
  splitProps,
  useContext,
} from 'solid-js';
import { CollapseItemProps } from './interface';
import { CollapseContext } from './context';
import IconHover from '../_class/icon-hover';
import useKeyboardEvent from '../hooks/useKeyboardEvent';
import cs from '../utils/classNames';

const BASE_PREFIX = 'arco-collapse-item';

const CollapseItem: ParentComponent<CollapseItemProps> = props => {
  const [local, rest] = splitProps(props, [
    'class',
    'children',
    'name',
    'header',
    'contentStyle',
    'extra',
    'disabled',
    'destroyOnHide',
    'expandIcon',
    'showExpandIcon',
  ]);
  const ctx = useContext(CollapseContext)!;
  const getEventListeners = useKeyboardEvent({
    onKeyDown: e => {
      if (e.key === ' ' && e.target === e.currentTarget && !local.disabled) {
        e.preventDefault();
        ctx.onToggle(local.name, e);
      }
    },
  });
  let contentRef: HTMLDivElement | undefined;

  const isExpanded = createMemo(() => ctx.activeKeys().indexOf(local.name) > -1);
  const destroyOnHide = () =>
    'destroyOnHide' in props ? local.destroyOnHide : ctx.destroyOnHide();
  const mountOnEnter = () =>
    'destroyOnHide' in props ? local.destroyOnHide : ctx.destroyOnHide() || ctx.lazyload();
  const icon = () =>
    local.showExpandIcon === false
      ? null
      : 'expandIcon' in props
        ? local.expandIcon
        : ctx.expandIcon();

  const [mounted, setMounted] = createSignal(isExpanded() || !mountOnEnter());

  const onTransitionEnd = (e: TransitionEvent) => {
    const el = contentRef;
    if (!el || e.target !== el) return;
    if (isExpanded()) {
      el.style.height = '';
      el.style.display = '';
    } else {
      el.style.display = '';
      el.style.height = '';
      if (destroyOnHide()) {
        setMounted(false);
      }
    }
  };

  createEffect(
    on(
      isExpanded,
      expanded => {
        const el = contentRef;
        if (!el) return;
        if (expanded) {
          setMounted(true);
          el.style.display = 'block';
          el.style.height = '0';
          requestAnimationFrame(() => {
            el.style.height = `${el.scrollHeight}px`;
          });
        } else {
          el.style.display = 'block';
          el.style.height = `${el.scrollHeight}px`;
          el.offsetHeight; // eslint-disable-line
          el.style.height = '0';
        }
      },
      { defer: true }
    )
  );

  const clickEventHandler = (e: Event, regionLevel: number) => {
    if (local.disabled) return;
    const triggerRegion = ctx.triggerRegion();
    const triggerRegionLevel = triggerRegion === 'icon' ? 0 : triggerRegion === 'header' ? 1 : 2;
    if (
      regionLevel === triggerRegionLevel ||
      (triggerRegion === 'header' && [0, 1].includes(regionLevel))
    ) {
      ctx.onToggle(local.name, e);
    }
  };

  return (
    <div
      class={cs(
        BASE_PREFIX,
        {
          [`${BASE_PREFIX}-active`]: isExpanded(),
          [`${BASE_PREFIX}-no-icon`]: !icon(),
          [`${BASE_PREFIX}-disabled`]: local.disabled,
        },
        local.class
      )}
      {...rest}
    >
      <div
        role="button"
        aria-disabled={local.disabled}
        aria-expanded={isExpanded()}
        data-active-region={ctx.triggerRegion()}
        tabIndex={local.disabled ? -1 : 0}
        class={cs(`${BASE_PREFIX}-header`, `${BASE_PREFIX}-header-${ctx.expandIconPosition()}`, {
          [`${BASE_PREFIX}-header-disabled`]: local.disabled,
        })}
        onClick={e => clickEventHandler(e, 2)}
        {...getEventListeners({
          onPressEnter: e => {
            !local.disabled && ctx.onToggle(local.name, e);
          },
        })}
      >
        <Show when={icon()}>
          <IconHover
            prefix={BASE_PREFIX}
            disabled={local.disabled}
            class={cs({
              [`${BASE_PREFIX}-icon-hover-right`]: ctx.expandIconPosition() === 'right',
              [`${BASE_PREFIX}-header-icon-right`]: ctx.expandIconPosition() === 'right',
            })}
            onClick={e => clickEventHandler(e, 0)}
          >
            <span
              class={cs(`${BASE_PREFIX}-header-icon`, {
                [`${BASE_PREFIX}-header-icon-down`]: isExpanded(),
              })}
            >
              {icon()}
            </span>
          </IconHover>
        </Show>
        <div class={`${BASE_PREFIX}-header-title`} onClick={e => clickEventHandler(e, 1)}>
          {local.header}
        </div>
        <Show when={local.extra}>
          <div class={`${BASE_PREFIX}-header-extra`} onClick={e => e.stopPropagation()}>
            {local.extra}
          </div>
        </Show>
      </div>
      <div
        role="region"
        ref={contentRef}
        class={cs(`${BASE_PREFIX}-content`, {
          [`${BASE_PREFIX}-content-expanded`]: isExpanded(),
        })}
        onTransitionEnd={onTransitionEnd}
      >
        <Show when={mounted()}>
          <div style={local.contentStyle} class={`${BASE_PREFIX}-content-box`}>
            {local.children}
          </div>
        </Show>
      </div>
    </div>
  );
};

export default CollapseItem;
