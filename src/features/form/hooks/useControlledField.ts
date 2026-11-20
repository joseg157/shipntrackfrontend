import { useEffect } from 'react';

import {
  useFormContext,
  useController,
  type FieldValues,
  type Path,
  type RegisterOptions,
} from 'react-hook-form';

const useControlledField = <TFieldValues extends FieldValues, TName extends Path<TFieldValues>>(
  name: TName,
  rules?: Omit<
    RegisterOptions<TFieldValues, TName>,
    'valueAsNumber' | 'valueAsDate' | 'setValueAs'
  >,
  disabled?: boolean,
) => {
  const { control } = useFormContext<TFieldValues>();

  const controller = useController({
    name,
    control,
    rules: disabled ? undefined : rules,
    disabled,
  });

  useEffect(() => {
    if (disabled) {
      controller.field.onChange(undefined);
    }
  }, [disabled, controller.field]);

  return controller;
};

export default useControlledField;
