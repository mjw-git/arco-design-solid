import { JSX } from 'solid-js';

/**
 * @title Card
 */
export interface CardProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title' | 'class'> {
  style?: JSX.CSSProperties;
  class?: string | string[];
  children?: JSX.Element;
  /**
   * @zh 是否有边框
   * @en Whether to have a border
   * @defaultValue true
   */
  bordered?: boolean;
  /**
   * @zh 是否为加载中
   * @en Whether to be loading
   */
  loading?: boolean;
  /**
   * @zh 是否可悬浮
   * @en Whether it can be hovered
   */
  hoverable?: boolean;
  /**
   * @zh 卡片尺寸
   * @en The size of the card
   * @defaultValue default
   */
  size?: 'default' | 'small';
  /**
   * @zh 卡片标题
   * @en Card title
   */
  title?: JSX.Element;
  /**
   * @zh 卡片右上角的操作区域
   * @en The operating area in the upper right corner of the card
   */
  extra?: JSX.Element;
  /**
   * @zh 卡片封面
   * @en Card cover
   */
  cover?: JSX.Element;
  /**
   * @zh 卡片底部的操作组
   * @en Action list at the bottom of the card
   */
  actions?: JSX.Element[];
  /**
   * @zh 自定义标题区域样式
   * @en Custom title area style
   */
  headerStyle?: JSX.CSSProperties;
  /**
   * @zh 内容区域自定义样式
   * @en Custom content area style
   */
  bodyStyle?: JSX.CSSProperties;
}

/**
 * @title Card.Meta
 */
export interface CardMetaProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title' | 'class'> {
  style?: JSX.CSSProperties;
  class?: string | string[];
  /**
   * @zh 头像
   * @en Avatar
   */
  avatar?: JSX.Element;
  /**
   * @zh 标题
   * @en Title
   */
  title?: JSX.Element;
  /**
   * @zh 描述
   * @en Description
   */
  description?: JSX.Element;
}

/**
 * @title Card.Grid
 */
export interface CardGridProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'class'> {
  children?: JSX.Element;
  style?: JSX.CSSProperties;
  class?: string | string[];
  /**
   * @zh 是否可以悬浮
   * @en Whether it can be hovered
   */
  hoverable?: boolean;
}
