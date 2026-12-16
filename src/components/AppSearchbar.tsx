import { Search, X } from 'lucide-react-native';
import React from 'react';
import { Searchbar, type SearchbarProps } from 'react-native-paper';

/** Paper's Searchbar with Lucide icons (its default icons need an icon font we don't ship). */
export function AppSearchbar(props: SearchbarProps) {
  return (
    <Searchbar
      icon={({ size, color }) => <Search size={size} color={color} />}
      clearIcon={({ size, color }) => <X size={size} color={color} />}
      {...props}
    />
  );
}
