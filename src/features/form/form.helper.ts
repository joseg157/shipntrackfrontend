/* eslint-disable @typescript-eslint/no-explicit-any */

export interface ArrayDiff<T> {
  added: T[];
  removed: T[];
  same: T[];
}

type TransformArraysToArrayDiff<T> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? ArrayDiff<U>
    : T[K] extends Record<string, any>
      ? TransformArraysToArrayDiff<T[K]>
      : T[K];
};

type DirtyValuesResult<T extends Record<string, any>> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? ArrayDiff<U>
    : T[K] extends Record<string, any>
      ? TransformArraysToArrayDiff<T[K]>
      : T[K];
};

/**
 * Compares two arrays and returns the differences.
 * @param oldArr - Original array
 * @param newArr - Updated array
 * @param compareFn - Optional comparator function for complex object comparison
 */
export const diffArrays = <T>(
  oldArr: T[],
  newArr: T[],
  compareFn?: (a: T, b: T) => boolean,
): ArrayDiff<T> => {
  const compare = compareFn || ((a: T, b: T) => a === b);

  return {
    added: newArr.filter((newItem) => !oldArr.some((oldItem) => compare(oldItem, newItem))),
    removed: oldArr.filter((oldItem) => !newArr.some((newItem) => compare(oldItem, newItem))),
    same: newArr.filter((newItem) => oldArr.some((oldItem) => compare(oldItem, newItem))),
  };
};

/**
 * Returns only the values marked as dirty, recursively handling nested objects and arrays.
 * For nested objects: returns the whole object, but array properties within it are converted to ArrayDiff.
 * @param dirtyFields - Object marking which fields changed
 * @param newValues - New form values
 * @param oldValues - Old form values (optional, used for array comparisons)
 * @param compareFn - Optional comparator for array item comparison (useful for objects)
 */
export const getDirtyValues = <T extends Record<string, any>>(
  dirtyFields: Partial<Record<keyof T, any>>,
  newValues: T,
  oldValues?: T,
  compareFn?: (a: any, b: any) => boolean,
): DirtyValuesResult<T> => {
  return Object.keys(dirtyFields).reduce((result, key) => {
    const k = key as keyof T;

    if (dirtyFields[k] === true) {
      const newValue = newValues[k];
      const oldValue = oldValues?.[k];

      if (Array.isArray(newValue)) {
        result[k] = diffArrays(
          Array.isArray(oldValue) ? oldValue : [],
          newValue,
          compareFn,
        ) as T[keyof T];
      } else {
        result[k] = newValue;
      }
    } else if (Array.isArray(dirtyFields[k])) {
      const newArray = newValues[k] as any[];
      const oldArray = oldValues?.[k] as any[] | undefined;

      result[k] = newArray.map((item, idx) =>
        getDirtyValues(
          dirtyFields[k][idx] as Partial<Record<string, any>>,
          item as Record<string, any>,
          oldArray?.[idx] as Record<string, any>,
          compareFn,
        ),
      ) as T[keyof T];
    } else if (typeof dirtyFields[k] === 'object' && dirtyFields[k] !== null) {
      const nestedDirty = dirtyFields[k] as Partial<Record<string, any>>;
      const nestedNew = newValues[k] as Record<string, any>;
      const nestedOld = oldValues?.[k] as Record<string, any> | undefined;

      const nestedResult: Record<string, any> = {};

      Object.keys(nestedDirty).forEach((nestedKey) => {
        const nestedValue = nestedNew[nestedKey];
        const nestedOldValue = nestedOld?.[nestedKey];

        if (nestedDirty[nestedKey] === true) {
          if (Array.isArray(nestedValue)) {
            nestedResult[nestedKey] = diffArrays(
              Array.isArray(nestedOldValue) ? nestedOldValue : [],
              nestedValue,
              compareFn,
            );
          } else {
            nestedResult[nestedKey] = nestedValue;
          }
        } else if (typeof nestedDirty[nestedKey] === 'object' && nestedDirty[nestedKey] !== null) {
          nestedResult[nestedKey] = getDirtyValues(
            nestedDirty[nestedKey] as Partial<Record<string, any>>,
            nestedValue as Record<string, any>,
            nestedOldValue as Record<string, any>,
            compareFn,
          );
        }
      });

      result[k] = nestedResult as T[keyof T];
    }

    return result;
  }, {} as Partial<T>);
};
