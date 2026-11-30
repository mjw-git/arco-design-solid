import { onCleanup, ParentComponent, splitProps, useContext } from 'solid-js';
import { CardGridProps } from './interface';
import { CardContext } from './context';
import cs from '../utils/classNames';

const BASE_PREFIX = 'arco-card-grid';

const Grid: ParentComponent<CardGridProps> = props => {
  const [local, rest] = splitProps(props, ['class', 'children', 'hoverable']);
  const ctx = useContext(CardContext);
  const unregister = ctx.registerGrid?.();
  onCleanup(() => unregister?.());

  return (
    <div
      class={cs(BASE_PREFIX, { [`${BASE_PREFIX}-hoverable`]: local.hoverable }, local.class)}
      {...rest}
    >
      {local.children}
    </div>
  );
};

export default Grid;
