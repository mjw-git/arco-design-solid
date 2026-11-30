import { Component, createSignal, mergeProps, Show, splitProps } from 'solid-js';
import { Transition } from 'solid-transition-group';
import {
  IconCheckCircleFill,
  IconClose,
  IconCloseCircleFill,
  IconExclamationCircleFill,
  IconInfoCircleFill,
} from 'arco-solid-icon';
import { AlertProps } from './interface';
import cs from '../utils/classNames';

const BASE_PREFIX = 'arco-alert';

const defaultProps: AlertProps = {
  showIcon: true,
  type: 'info',
};

const Alert: Component<AlertProps> = props => {
  const merged = mergeProps(defaultProps, props);
  const [local, rest] = splitProps(merged, [
    'class',
    'action',
    'type',
    'title',
    'content',
    'icon',
    'showIcon',
    'closable',
    'closeable',
    'afterClose',
    'onClose',
    'closeElement',
    'banner',
  ]);
  const [visible, setVisible] = createSignal(true);

  const iconNode = () => {
    if (local.icon) {
      return local.icon;
    }
    switch (local.type) {
      case 'info':
        return <IconInfoCircleFill />;
      case 'success':
        return <IconCheckCircleFill />;
      case 'warning':
        return <IconExclamationCircleFill />;
      case 'error':
        return <IconCloseCircleFill />;
      default:
        return null;
    }
  };

  const closable = () => ('closeable' in props ? local.closeable : local.closable);

  const onHandleClose = (e: MouseEvent) => {
    setVisible(false);
    local.onClose?.(e);
  };

  const mergeCls = () =>
    cs(
      BASE_PREFIX,
      `${BASE_PREFIX}-${local.type}`,
      {
        [`${BASE_PREFIX}-with-title`]: local.title,
        [`${BASE_PREFIX}-banner`]: local.banner,
      },
      local.class
    );

  return (
    <Transition
      onExit={(el, done) => {
        (el as HTMLElement).style.transformOrigin = '0 0';
        const animation = el.animate(
          [
            { opacity: 1, transform: 'scaleY(1)' },
            { opacity: 0, transform: 'scaleY(0.8)' },
          ],
          { duration: 300, easing: 'cubic-bezier(0.3, 1.3, 0.3, 1)' }
        );
        animation.finished.then(() => {
          done();
          local.afterClose?.();
        });
      }}
    >
      <Show when={visible()}>
        <div class={mergeCls()} role="alert" {...rest}>
          <Show when={local.showIcon}>
            <div class={`${BASE_PREFIX}-icon-wrapper`}>{iconNode()}</div>
          </Show>
          <div class={`${BASE_PREFIX}-content-wrapper`}>
            <Show when={local.title}>
              <div class={`${BASE_PREFIX}-title`}>{local.title}</div>
            </Show>
            <Show when={local.content}>
              <div class={`${BASE_PREFIX}-content`}>{local.content}</div>
            </Show>
          </div>
          <Show when={local.action}>
            <div class={`${BASE_PREFIX}-action`}>{local.action}</div>
          </Show>
          <Show when={closable()}>
            <button
              type="button"
              aria-label="Close"
              onClick={onHandleClose}
              class={`${BASE_PREFIX}-close-btn`}
            >
              {local.closeElement || <IconClose />}
            </button>
          </Show>
        </div>
      </Show>
    </Transition>
  );
};

export default Alert;
