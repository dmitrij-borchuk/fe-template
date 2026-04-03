import { forwardRef } from 'react';
import MuiTextField, { type TextFieldProps as MuiTextFieldProps } from '@mui/material/TextField';

export type TextFieldProps = MuiTextFieldProps;
export const TextField = forwardRef<HTMLDivElement, TextFieldProps>(function TextField({ fullWidth, ...props }, ref) {
  return <MuiTextField {...props} inputRef={ref} fullWidth={fullWidth} />;
});
