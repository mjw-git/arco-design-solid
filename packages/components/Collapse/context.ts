import { createContext, JSX } from 'solid-js';
import { CollapseProps } from './interface';

export const CollapseContext = createContext<{
  activeKeys: () => string[];
  expandIcon: () => JSX.Element;
  expandIconPosition: () => CollapseProps['expandIconPosition'];
  triggerRegion: () => CollapseProps['triggerRegion'];
  lazyload: () => boolean | undefined;
  destroyOnHide: () => boolean | undefined;
  onToggle: (key: string, e: Event) => void;
}>();
