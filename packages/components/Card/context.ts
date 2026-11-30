import { createContext, JSX } from 'solid-js';

export const CardContext = createContext<{
  actionList?: () => JSX.Element;
  registerMeta?: () => () => void;
  registerGrid?: () => () => void;
}>({});
