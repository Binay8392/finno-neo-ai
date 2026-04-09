import { ReactNode } from 'react';
import clsx from 'clsx';

type Props = {
  title?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
};

const Card = ({ title, actions, children, className }: Props) => (
  <div className={clsx('glass gradient-border rounded-2xl p-4 text-slate-100', className)}>
    {(title || actions) && (
      <div className="mb-3 flex items-center justify-between">
        {title && <h3 className="text-sm font-semibold text-white">{title}</h3>}
        {actions}
      </div>
    )}
    {children}
  </div>
);

export default Card;
