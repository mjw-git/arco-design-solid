import { createSignal, mergeProps, ParentComponent, splitProps } from 'solid-js';
import { IconCaretLeft, IconCaretRight } from 'arco-solid-icon';
import { CollapseProps } from './interface';
import { CollapseContext } from './context';
import CollapseItem from './item';
import cs from '../utils/classNames';

const BASE_PREFIX = 'arco-collapse';

const getActiveKeys = (keys: string | string[] | undefined, accordion?: boolean) => {
  const res = ([] as (string | undefined)[]).concat(keys).filter(k => k !== undefined) as string[];
  return accordion ? res.slice(0, 1) : res;
};

const defaultProps: CollapseProps = {
  bordered: true,
  lazyload: true,
  expandIconPosition: 'left',
};

const Collapse: ParentComponent<CollapseProps> & { Item: typeof CollapseItem } = props => {
  const merged = mergeProps(defaultProps, props);
  const [local, rest] = splitProps(merged, [
    'class',
    'children',
    'activeKey',
    'defaultActiveKey',
    'bordered',
    'lazyload',
    'expandIcon',
    'expandIconPosition',
    'destroyOnHide',
    'accordion',
    'triggerRegion',
    'onChange',
  ]);

  const [innerKeys, setInnerKeys] = createSignal<string[]>(
    getActiveKeys(local.defaultActiveKey, local.accordion)
  );
  const activeKeys = () =>
    'activeKey' in props ? getActiveKeys(local.activeKey, local.accordion) : innerKeys();

  const onToggle = (key: string, e: Event) => {
    let newActiveKeys = [...activeKeys()];
    const index = newActiveKeys.indexOf(key);
    if (index > -1) {
      newActiveKeys.splice(index, 1);
    } else if (local.accordion) {
      newActiveKeys = [key];
    } else {
      newActiveKeys.push(key);
    }
    if (!('activeKey' in props)) {
      setInnerKeys(newActiveKeys);
    }
    local.onChange?.(key, newActiveKeys, e);
  };

  const expandIcon = () => {
    if ('expandIcon' in props) {
      return local.expandIcon;
    }
    return local.expandIconPosition === 'right' ? <IconCaretLeft /> : <IconCaretRight />;
  };

  return (
    <CollapseContext.Provider
      value={{
        activeKeys,
        expandIcon,
        onToggle,
        expandIconPosition: () => local.expandIconPosition,
        triggerRegion: () => local.triggerRegion,
        lazyload: () => local.lazyload,
        destroyOnHide: () => local.destroyOnHide,
      }}
    >
      <div
        class={cs(
          BASE_PREFIX,
          `${BASE_PREFIX}-${local.bordered ? 'border' : 'borderless'}`,
          local.class
        )}
        {...rest}
      >
        {local.children}
      </div>
    </CollapseContext.Provider>
  );
};

Collapse.Item = CollapseItem;

export default Collapse;
