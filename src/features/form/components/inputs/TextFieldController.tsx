import { type FieldValues, type Path } from 'react-hook-form';
import TextField from '@mui/material/TextField';

import type { TextFieldControllerProps } from '../../input.types';
import useControlledField from '../../hooks/useControlledField';

export function TextFieldController<
  TFieldValues extends FieldValues,
  TName extends Path<TFieldValues>,
>({
  name,
  rules,
  disabled,
  // TextField specific props
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  componentType,
  ...rest
}: TextFieldControllerProps<TFieldValues, TName>) {
  const {
    field,
    fieldState: { error },
  } = useControlledField<TFieldValues, TName>(name, rules, disabled);

  return (
    <TextField
      {...rest}
      onChange={field.onChange}
      onBlur={field.onBlur}
      name={field.name}
      value={field.value}
      disabled={field.disabled}
      inputRef={field.ref}
      error={!!error}
      helperText={error?.message}
    />
  );
}
