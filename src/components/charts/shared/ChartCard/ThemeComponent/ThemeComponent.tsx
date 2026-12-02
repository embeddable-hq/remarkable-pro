import React, { ReactNode, useMemo } from 'react';
import { useTheme } from '@embeddable.com/react';
import { Theme, ThemeComponents } from '../../../../../theme/theme.types';

export const ThemeComponent = ({
  name,
  fallback,
}: {
  name: keyof ThemeComponents;
  fallback: ReactNode;
}) => {
  const renderCustomComponent = (useTheme() as Theme).components?.[name];
  const CustomComponent = useMemo(
    () => renderCustomComponent && (() => <>{renderCustomComponent(React)}</>),
    [renderCustomComponent],
  );
  return CustomComponent ? <CustomComponent /> : fallback;
};
