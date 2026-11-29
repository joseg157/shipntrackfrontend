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
  FormLabelProps,
  FormControlLabelProps,
  FormHelperTextProps,
  FormGroupProps,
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

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type CheckboxGroupOption = string | number | Record<string, any>;

type RenderOption<TOption extends CheckboxGroupOption> = {
  option: TOption;

  /** The option's resolved value (via `getOptionValue`). */
  optionValue: string | number;

  /** The option's resolved label (via `getOptionLabel`). */
  label: string;

  /** Whether this option is currently selected. */
  checked: boolean;

  /** Call to toggle this option. */
  toggle: () => void;

  /** Index in the options array. */
  index: number;

  /** True if the whole group is disabled. */
  disabled: boolean;
};

export type CheckboxGroupControllerProps<
  TFieldValues extends FieldValues,
  TName extends Path<TFieldValues>,
  TOption extends CheckboxGroupOption,
> = GenericControllerProps<TFieldValues, TName> & {
  componentType: 'checkboxgroup';
  label?: React.ReactNode;
  options?: TOption[];

  /** Whether to display the checkboxes in a row.
   * @default true
   */
  row?: boolean;

  /** Get the display label for an option. Defaults to identity for primitives. */
  getOptionLabel?: (option: TOption) => string;

  /**
   * Get the "value" of an option used for selection comparison.
   * Defaults to the option itself (correct for primitives).
   * For object options, return the id (or any primitive).
   */
  getOptionValue?: (option: TOption) => string | number;

  /**
   * Get a stable key for an option, used as the React key when rendering options.
   * Defaults to the resolved option value.
   */
  getOptionKey?: (option: TOption) => string;

  /**
   * Optional: map a stored form value back to an option object.
   * Needed only when `options` are objects AND you want to pass objects
   * to custom rendering; otherwise the component works from `getOptionValue`.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  isOptionEqualToValue?: (option: TOption, value: any) => boolean;

  /**
   * Custom rendering
   */
  renderOption?: (args: RenderOption<TOption>) => React.ReactNode;

  slotProps?: {
    formControlProps?: FormControlProps;
    formLabelProps?: FormLabelProps;
    formGroupProps?: FormGroupProps;
    formHelperTextProps?: FormHelperTextProps;
    formControlLabelProps?: FormControlLabelProps;
  };
};
