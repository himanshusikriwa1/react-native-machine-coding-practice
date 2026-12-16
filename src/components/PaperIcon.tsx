import React from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Circle,
  CircleX,
  Minus,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Square,
  SquareCheck,
  SquareMinus,
  Trash2,
  X,
  type LucideIcon,
} from 'lucide-react-native';

/**
 * React Native Paper draws some icons itself (Searchbar, Checkbox, Chip...) using
 * MaterialCommunityIcons names. This maps those names, plus a few we use in
 * `icon="..."` props, onto Lucide so the app needs no icon font.
 */
const ICONS: Record<string, LucideIcon> = {
  magnify: Search,
  close: X,
  'close-circle': CircleX,
  'close-circle-outline': CircleX,
  check: Check,
  'checkbox-marked': SquareCheck,
  'checkbox-blank-outline': Square,
  'minus-box': SquareMinus,
  'arrow-left': ArrowLeft,
  'chevron-down': ChevronDown,
  'menu-down': ChevronDown,
  pencil: Pencil,
  delete: Trash2,
  plus: Plus,
  minus: Minus,
  refresh: RefreshCw,
};

interface PaperIconProps {
  name: string;
  color?: string;
  size: number;
}

export function PaperIcon({ name, color, size }: PaperIconProps) {
  const Icon = ICONS[name] ?? Circle;
  return <Icon color={color} size={size} />;
}
