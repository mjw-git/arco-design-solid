import { IconProps } from './interface';
import { ParentComponent, splitProps } from 'solid-js';
import cs from './utils/classNames';
const IconExclamation: ParentComponent<IconProps> & { displayName: string } = props => {
  const [local, rest] = splitProps(props, ['class']);

  const mergeCls = () => cs(local.class, 'arco-icon-exclamation', 'arco-icon');

  return (
    <svg
      fill="none"
      stroke="currentColor"
      stroke-width="4"
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      stroke-linecap="butt"
      stroke-linejoin="miter"
      class={mergeCls()}
      {...rest}
    >
      <path d="M23 9h2v21h-2z"></path>
      <path fill="currentColor" stroke="none" d="M23 9h2v21h-2z"></path>
      <path d="M23 37h2v2h-2z"></path>
      <path fill="currentColor" stroke="none" d="M23 37h2v2h-2z"></path>
    </svg>
  );
};
IconExclamation.displayName = 'IconExclamation';
export default IconExclamation;
