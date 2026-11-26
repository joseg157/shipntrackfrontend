import { type FieldValues, type Path } from 'react-hook-form';

import {
  TextFieldController,
  DatePickerController,
  CheckboxController,
  AutocompleteController,
  CheckboxGroupController,
} from './inputs';
import type {
  TextFieldControllerProps,
  DatePickerControllerProps,
  CheckboxControllerProps,
  CheckboxGroupOption,
  CheckboxGroupControllerProps,
  AutocompleteControllerProps,
} from '../input.types';

const createRHFController = <TFieldValues extends FieldValues>() => {
  type RHFControllerProps<TName extends Path<TFieldValues>> =
    | TextFieldControllerProps<TFieldValues, TName>
    | DatePickerControllerProps<TFieldValues, TName>
    | CheckboxControllerProps<TFieldValues, TName>
    | CheckboxGroupControllerProps<TFieldValues, TName, CheckboxGroupOption>
    | AutocompleteControllerProps<TFieldValues, TName, unknown, boolean, boolean, boolean>;

  function RHFController<TName extends Path<TFieldValues>>(
    props: TextFieldControllerProps<TFieldValues, TName>,
  ): React.JSX.Element;

  function RHFController<TName extends Path<TFieldValues>>(
    props: DatePickerControllerProps<TFieldValues, TName>,
  ): React.JSX.Element;

  function RHFController<TName extends Path<TFieldValues>>(
    props: CheckboxControllerProps<TFieldValues, TName>,
  ): React.JSX.Element;

  function RHFController<TName extends Path<TFieldValues>, TOption extends CheckboxGroupOption>(
    props: CheckboxGroupControllerProps<TFieldValues, TName, TOption>,
  ): React.JSX.Element;

  function RHFController<
    TName extends Path<TFieldValues>,
    TValue,
    Multiple extends boolean | undefined = false,
    DisableClearable extends boolean | undefined = false,
    FreeSolo extends boolean | undefined = false,
  >(
    props: AutocompleteControllerProps<
      TFieldValues,
      TName,
      TValue,
      Multiple,
      DisableClearable,
      FreeSolo
    >,
  ): React.JSX.Element;

  function RHFController<TName extends Path<TFieldValues>>(props: RHFControllerProps<TName>) {
    switch (props.componentType) {
      case 'textfield':
        return <TextFieldController {...props} />;
      case 'datepicker':
        return <DatePickerController {...props} />;
      case 'checkbox':
        return <CheckboxController {...props} />;
      case 'checkboxgroup':
        return <CheckboxGroupController {...props} />;
      case 'autocomplete':
        return <AutocompleteController {...props} />;
      default:
        return <div className="tw:font-bold tw:text-red-500">Unsupported component type</div>;
    }
  }

  RHFController.displayName = 'RHFController';

  return RHFController;
};

export default createRHFController;
