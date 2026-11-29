import React from 'react';
import {
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  FormLabel,
} from '@mui/material';
import { type FieldValues, type Path } from 'react-hook-form';

import type { CheckboxGroupControllerProps, CheckboxGroupOption } from '../../input.types';
import useControlledField from '../../hooks/useControlledField';

export function CheckboxGroupController<
  TFieldValues extends FieldValues,
  TName extends Path<TFieldValues>,
  TOption extends CheckboxGroupOption,
>({
  name,
  disabled,
  rules,
  label,
  options,
  row = true,
  getOptionLabel,
  getOptionValue,
  getOptionKey,
  isOptionEqualToValue,
  slotProps,
  renderOption,
}: CheckboxGroupControllerProps<TFieldValues, TName, TOption>) {
  const {
    field,
    fieldState: { error },
  } = useControlledField<TFieldValues, TName>(name, rules, disabled);

  const value = Array.isArray(field.value) ? field.value : [];

  const resolvedLabel = (opt: TOption) => {
    if (getOptionLabel) return getOptionLabel(opt);

    if (typeof opt === 'string' || typeof opt === 'number') return String(opt);

    if (typeof opt === 'object' && opt !== null) {
      // Will try get value common key names;
      // Note order matters: Prioritize 'label' over 'name', 'value', and 'id'.
      const commonKeys = ['label', 'name', 'value', 'id'];

      for (const key of commonKeys) {
        const value = opt[key as keyof TOption];
        if (typeof value === 'string' || typeof value === 'number') {
          return String(value); // returns as soon as a matching value is found.
        }
      }
    }

    throw new Error('Unable to resolve option label. Provide getOptionLabel');
  };

  const resolvedValue = (opt: TOption) => {
    if (getOptionValue) return getOptionValue(opt);

    if (typeof opt === 'string' || typeof opt === 'number') return opt;

    if (typeof opt === 'object' && opt !== null) {
      const commonKeys = ['value', 'id', 'name'];

      for (const key of commonKeys) {
        const value = opt[key as keyof TOption];
        if (typeof value === 'string' || typeof value === 'number') {
          return value;
        }
      }
    }

    throw new Error('Unable to resolve option value. Provide getOptionValue');
  };

  const resolvedKey = (opt: TOption) => {
    if (getOptionKey) return getOptionKey(opt);

    return String(resolvedValue(opt));
  };

  const isSelected = (opt: TOption) => {
    const optValue = resolvedValue(opt);

    if (isOptionEqualToValue) {
      return value.some((storeValue) => isOptionEqualToValue(opt, storeValue));
    }

    return value.some((storeValue) => {
      if (storeValue === optValue) return true; // string or number matching?

      if (typeof storeValue === 'object' && storeValue !== null) {
        return resolvedValue(storeValue as TOption) === optValue;
      }

      return false;
    });
  };

  const removeStoreValue = (opt: TOption) => {
    const optValue = resolvedValue(opt);

    if (isOptionEqualToValue) {
      return value.filter((storeValue) => !isOptionEqualToValue(opt, storeValue));
    }

    return value.filter((storeValue) => {
      if (storeValue === optValue) return false;

      if (typeof storeValue === 'object' && storeValue !== null) {
        return resolvedValue(storeValue as TOption) !== optValue;
      }

      return true;
    });
  };

  const onToggle = (opt: TOption) => () => {
    if (isSelected(opt)) {
      field.onChange(removeStoreValue(opt));
    } else {
      field.onChange([...value, resolvedValue(opt)]);
    }
  };

  return (
    <FormControl
      {...slotProps?.formControlProps}
      error={!!error}
      onBlur={field.onBlur}
      disabled={field.disabled}
    >
      {label && (
        <FormLabel className="tw:font-semibold" {...slotProps?.formLabelProps}>
          {label}
        </FormLabel>
      )}

      <FormGroup {...slotProps?.formGroupProps} row={row}>
        {options?.map((opt, index) => {
          const checked = isSelected(opt);
          const optionValue = resolvedValue(opt);
          const optionLabel = resolvedLabel(opt);

          const optionDisabled =
            typeof opt === 'object' && opt != null && 'disabled' in opt
              ? opt.disabled === true
              : false;

          if (renderOption) {
            return (
              <React.Fragment key={resolvedKey(opt)}>
                {renderOption({
                  option: opt,
                  optionValue,
                  label: optionLabel,
                  checked,
                  disabled: !!field.disabled || optionDisabled,
                  toggle: onToggle(opt),
                  index,
                })}
              </React.Fragment>
            );
          }

          return (
            <FormControlLabel
              {...slotProps?.formControlLabelProps}
              key={resolvedKey(opt)}
              label={optionLabel}
              control={
                <Checkbox
                  checked={checked}
                  value={optionValue}
                  onChange={onToggle(opt)}
                  disabled={!!field.disabled || optionDisabled}
                />
              }
            />
          );
        })}
      </FormGroup>

      {error && (
        <FormHelperText {...slotProps?.formHelperTextProps}>{error.message}</FormHelperText>
      )}
    </FormControl>
  );
}
