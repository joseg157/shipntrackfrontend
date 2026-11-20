import {
  type FieldValues,
  type Path,
  type RegisterOptions,
  type ControllerRenderProps,
} from 'react-hook-form';

import type {
  TextFieldProps,
  AutocompleteProps,
  CheckboxProps,
  FormControlProps,
  FormControlLabelProps,
  FormHelperTextProps,
} from '@mui/material';
import { type DatePickerProps } from '@mui/x-date-pickers/DatePicker';

// Exclude all fields (onChange, onBlur, etc.) from the props passed to the controller components. Why? Because these fields are managed by react-hook-form's Controller and should not be manually passed to the underlying MUI components.;
type ControllerRenderPropsKeys = keyof ControllerRenderProps<object>;

interface GenericControllerProps<
  TFieldValues extends FieldValues,
  TName extends Path<TFieldValues>,
> {
  name: TName;
  rules?: Omit<
    RegisterOptions<TFieldValues, TName>,
    'valueAsNumber' | 'valueAsDate' | 'setValueAs'
  >;
  disabled?: boolean;
}

export type TextFieldControllerProps<
  TFieldValues extends FieldValues,
  TName extends Path<TFieldValues>,
> = GenericControllerProps<TFieldValues, TName> &
  Omit<TextFieldProps, ControllerRenderPropsKeys> & {
    componentType: 'textfield';
  };

export type DatePickerControllerProps<
  TFieldValues extends FieldValues,
  TName extends Path<TFieldValues>,
> = GenericControllerProps<TFieldValues, TName> &
  Omit<DatePickerProps, ControllerRenderPropsKeys> & {
    componentType: 'datepicker';
  };

type CustomSlotProps = {
  formControl?: FormControlProps;
  formControlLabel?: FormControlLabelProps;
  formHelperText?: FormHelperTextProps;
};

export type CheckboxControllerProps<
  TFieldValues extends FieldValues,
  TName extends Path<TFieldValues>,
> = GenericControllerProps<TFieldValues, TName> &
  Omit<CheckboxProps, ControllerRenderPropsKeys> & {
    componentType: 'checkbox';
    label?: React.ReactNode;
    slotProps?: CustomSlotProps;
  };

export type AutocompleteControllerProps<
  TFieldValues extends FieldValues,
  TName extends Path<TFieldValues>,
  TValue,
  Multiple extends boolean | undefined = false,
  DisableClearable extends boolean | undefined = false,
  FreeSolo extends boolean | undefined = false,
> = GenericControllerProps<TFieldValues, TName> &
  Omit<
    AutocompleteProps<TValue, Multiple, DisableClearable, FreeSolo>,
    ControllerRenderPropsKeys | 'renderInput'
  > & {
    componentType: 'autocomplete';
    label?: React.ReactNode;
  };
