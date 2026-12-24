import Link from '@docusaurus/Link';
import { type IconProps } from '@site/src/components/svg/icons';
import React from 'react';

interface IFeatureCardProps {
  Icon: React.ComponentType<IconProps>;
  title: string;
  description: string;
  to: string;
}

const FeatureCard: React.FC<IFeatureCardProps> = ({
  Icon,
  title,
  description,
  to,
}) => {
  return (
    <Link
      to={to}
      className="group flex flex-col gap-6 rounded-[28px] bg-neutral-gray-100 p-7 text-neutral-text-3 no-underline transition-colors duration-200 hover:bg-neutral-gray-150 hover:text-neutral-text-3 hover:no-underline lg:p-8"
    >
      <span className="flex size-11 items-center justify-center rounded-square bg-brand-primary-600 text-neutral-gray-white">
        <Icon size={22} />
      </span>
      <span className="flex flex-col gap-3">
        <span className="text-[20px] font-bold leading-[1.4] tracking-[-0.5px] text-neutral-text-1 lg:text-[22px]">
          {title}
        </span>
        <span className="text-[16px] font-medium leading-[1.6]">
          {description}
        </span>
      </span>
    </Link>
  );
};

export default FeatureCard;
