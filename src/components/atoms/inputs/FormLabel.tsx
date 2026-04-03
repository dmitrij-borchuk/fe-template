import { type PropsWithChildren } from 'react';
import Typography, { type TypographyProps } from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import { Flex } from '../layout';

export type FormLabelProps = TypographyProps & {
  disabled?: boolean;
};
export function FormLabel({ disabled, children }: PropsWithChildren<FormLabelProps>) {
  const theme = useTheme();
  return (
    <Flex alignItems="center" gap={1}>
      <Typography variant="subtitle2" color={disabled ? theme.palette.text.disabled : undefined}>
        {children}
      </Typography>
    </Flex>
  );
}
