import { LucideIcon } from 'lucide-react';

export interface FeatureProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface NavLinkProps {
  label: string;
  href: string;
  isActive?: boolean;
}