import { type FieldValues, type Path } from 'react-hook-form';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import type { DatePickerControllerProps } from '../../input.types';
import useControlledField from '../../hooks/useControlledField';

export function DatePickerController<
  TFieldValues extends FieldValues,
  TName extends Path<TFieldValues>,
>({
  name,
  rules,
  disabled,

  // DatePicker specific props
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  componentType,
  slotProps,
  ...rest
}: DatePickerControllerProps<TFieldValues, TName>) {
  const {
    field,
    fieldState: { error },
  } = useControlledField(name, rules, disabled);

  return (
    <DatePicker
      {...rest}
      onChange={field.onChange}
      name={field.name}
      value={field.value}
      disabled={field.disabled}
      inputRef={field.ref}
      slotProps={{
        ...slotProps,
        textField: {
          ...slotProps?.textField,
          onBlur: field.onBlur,
          error: !!error,
          helperText: error?.message,
        },
      }}
    />
  );
}
