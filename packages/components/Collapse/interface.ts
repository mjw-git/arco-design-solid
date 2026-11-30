import { JSX } from 'solid-js';

/**
 * @title Collapse
 */
export interface CollapseProps
  extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'class' | 'onChange'> {
  style?: JSX.CSSProperties;
  class?: string | string[];
  children?: JSX.Element;
  /**
   * @zh 当前面板选中值
   * @en Currently active panel
   */
  activeKey?: string | string[];
  /**
   * @zh 默认展开的面板
   * @en Initial active panel
   */
  defaultActiveKey?: string | string[];
  /**
   * @zh 是否是手风琴模式
   * @en Whether to use accordion mode
   */
  accordion?: boolean;
  /**
   * @zh 自定义展开图标
   * @en Custom expand icon
   */
  expandIcon?: JSX.Element;
  /**
   * @zh 展开图标的位置
   * @en Position of the expand icon
   * @defaultValue left
   */
  expandIconPosition?: 'left' | 'right';
  /**
   * @zh 无边框样式
   * @en Whether to render with border
   * @defaultValue true
   */
  bordered?: boolean;
  /**
   * @zh 设置为 `true` 时，挂载时不会渲染被隐藏的面板。
   * @en If `true`, hidden panels are not rendered on mount
   * @defaultValue true
   */
  lazyload?: boolean;
  /**
   * @zh 是否销毁被折叠的面板
   * @en Whether to destroy collapsed panels
   */
  destroyOnHide?: boolean;
  /**
   * @zh 可触发折叠操作的区域
   * @en Region that can trigger collapse
   */
  triggerRegion?: 'header' | 'icon';
  /**
   * @zh 展开面板改变时触发
   * @en Callback when the active panels change
   */
  onChange?: (key: string, keys: string[], e: Event) => void;
}

/**
 * @title Collapse.Item
 */
export interface CollapseItemProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'class'> {
  style?: JSX.CSSProperties;
  class?: string | string[];
  children?: JSX.Element;
  /**
   * @zh 内容区域的附加样式。
   * @en Additional style of the content area
   */
  contentStyle?: JSX.CSSProperties;
  /**
   * @zh 折叠面板头部内容，允许自定义
   * @en Header content of the panel
   */
  header?: JSX.Element;
  /**
   * @zh 对应 activeKey，当前面板组件的的唯一标识
   * @en Unique key of the panel, corresponding to `activeKey`
   */
  name: string;
  /**
   * @zh 是否禁用
   * @en Whether the panel is disabled
   */
  disabled?: boolean;
  /**
   * @zh 自定义展开图标
   * @en Custom expand icon
   */
  expandIcon?: JSX.Element;
  /**
   * @zh 是否展示展开按钮
   * @en Whether to show the expand icon
   * @defaultValue true
   */
  showExpandIcon?: boolean;
  /**
   * @zh 额外节点
   * @en Extra element in the header
   */
  extra?: JSX.Element;
  /**
   * @zh 面板被折叠时是否销毁节点，优先级高于 `Collapse` 的 `destroyOnHide`
   * @en Whether to destroy the content when collapsed. Higher priority than `destroyOnHide` of `Collapse`
   */
  destroyOnHide?: boolean;
}
