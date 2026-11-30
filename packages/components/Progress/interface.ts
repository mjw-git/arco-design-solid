import { JSX } from 'solid-js';

/**
 * @title Progress
 */
export interface ProgressProps extends Omit<JSX.HTMLAttributes<HTMLDivElement>, 'class' | 'color'> {
  style?: JSX.CSSProperties;
  class?: string | string[];
  /**
   * @zh 进度条类型
   * @en Type of progress
   * @defaultValue line
   */
  type?: 'line' | 'circle';
  /**
   * @zh 显示步骤进度条
   * @en Display step progress bar
   */
  steps?: number;
  /**
   * @zh 动画效果，仅在 `type=line` 时可用
   * @en Animation effect, only available when `type=line`
   */
  animation?: boolean;
  /**
   * @zh 进度条状态
   * @en Status of progress
   */
  status?: 'success' | 'error' | 'normal' | 'warning';
  /**
   * @zh 进度条颜色，优先级高于 `status`。传入对象时，会显示渐变色进度条。
   * @en Color of progress bar. Higher priority than `status`. A gradient bar is displayed when an object is passed.
   */
  color?: string | { [key: string]: string };
  /**
   * @zh 剩余进度条颜色。
   * @en Color of the remaining progress bar
   */
  trailColor?: string;
  /**
   * @zh 是否展示文本
   * @en Whether to display text
   * @defaultValue true
   */
  showText?: boolean;
  /**
   * @zh 进度条文本函数
   * @en Text formatting function
   */
  formatText?: (percent: number) => JSX.Element;
  /**
   * @zh 百分比
   * @en Percentage
   * @defaultValue 0
   */
  percent: number;
  /**
   * @zh 进度条线的宽度
   * @en Width of the progress line
   */
  strokeWidth?: number;
  /**
   * @zh 进度条的宽度。`circle` 类型的进度条仅支持数字类型的`width`
   * @en Width of the progress bar. `circle` progress only supports numeric `width`
   */
  width?: string | number;
  /**
   * @zh 不同尺寸的进度条
   * @en Size of progress
   * @defaultValue default
   */
  size?: 'small' | 'default' | 'mini' | 'large';
  /**
   * @zh 加载中的进度条是否显示缓冲区。仅对 `type=line` 且加载中的进度条有效。
   * @en Whether to show buffer. Only works for `type=line` progress that is loading.
   */
  buffer?: boolean;
  /**
   * @zh 缓冲区的颜色
   * @en Color of buffer
   */
  bufferColor?: string | { [key: string]: string };
}

export type InnerProgressProps = ProgressProps & {
  prefixCls: string;
  status: NonNullable<ProgressProps['status']>;
  pathStrokeColor?: string;
  pathStrokeWidth?: number;
};
