import { type FieldValues, type Path } from 'react-hook-form';
import { Checkbox, FormControl, FormControlLabel, FormHelperText } from '@mui/material';

import type { CheckboxControllerProps } from '../../input.types';
import useControlledField from '../../hooks/useControlledField';

export function CheckboxController<
  TFieldValues extends FieldValues,
  TName extends Path<TFieldValues>,
>({
  name,
  label,
  rules,
  disabled,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  componentType,
  slotProps,
  ...checkboxProps
}: CheckboxControllerProps<TFieldValues, TName>) {
  const {
    field,
    fieldState: { error },
  } = useControlledField<TFieldValues, TName>(name, rules, disabled);

  const checkbox = (
    <Checkbox
      {...checkboxProps}
      color={error ? 'error' : 'primary'}
      checked={field.value || false}
      onChange={(event) => field.onChange(event.target.checked)}
      onBlur={field.onBlur}
      disabled={field.disabled}
      slotProps={{ input: { ref: field.ref } }}
    />
  );

  if (!label) {
    return checkbox;
  }

  return (
    <FormControl {...slotProps?.formControl} error={!!error} disabled={field.disabled}>
      <FormControlLabel {...slotProps?.formControlLabel} label={label} control={checkbox} />
      {error?.message && (
        <FormHelperText {...slotProps?.formHelperText}>{error.message}</FormHelperText>
      )}
    </FormControl>
  );
}
