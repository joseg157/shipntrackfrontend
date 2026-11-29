import { type FieldValues, type Path } from 'react-hook-form';
import { Autocomplete, TextField, type AutocompleteValue } from '@mui/material';

import type { AutocompleteControllerProps } from '../../input.types';
import useControlledField from '../../hooks/useControlledField';

export function AutocompleteController<
  TFieldValues extends FieldValues,
  TName extends Path<TFieldValues>,
  TValue,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
  FreeSolo extends boolean | undefined = false,
>({
  label,
  name,
  rules,
  disabled,
  multiple,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  componentType,
  ...autocompleteProps
}: AutocompleteControllerProps<TFieldValues, TName, TValue, Multiple, DisableClearable, FreeSolo>) {
  const {
    field,
    fieldState: { error },
  } = useControlledField<TFieldValues, TName>(name, rules, disabled);

  const value = (multiple ? (field.value ?? []) : (field.value ?? null)) as AutocompleteValue<
    TValue,
    Multiple,
    DisableClearable,
    FreeSolo
  >;

  return (
    <Autocomplete
      {...autocompleteProps}
      multiple={multiple}
      value={value}
      onChange={(_, newValue) => field.onChange(newValue)}
      onBlur={field.onBlur}
      disabled={field.disabled}
      renderInput={(params) => (
        <TextField
          {...params}
          name={field.name}
          inputRef={field.ref}
          label={label}
          error={!!error}
          helperText={error?.message}
        />
      )}
    />
  );
}
