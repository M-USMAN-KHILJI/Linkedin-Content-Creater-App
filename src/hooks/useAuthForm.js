import { useCallback, useRef, useState } from 'react';
import { validateField, validateWithSchema } from '../utils/authValidation';

/**
 * Manages form state, touch tracking, blur validation, and submit validation
 * using a Zod schema.
 */
export function useAuthForm(schema, initialValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const valuesRef = useRef(initialValues);
  const errorsRef = useRef({});
  const touchedRef = useRef({});

  const setFieldValue = useCallback(
    (fieldName, value) => {
      const nextValues = { ...valuesRef.current, [fieldName]: value };
      valuesRef.current = nextValues;
      setValues(nextValues);

      const nextErrors = { ...errorsRef.current };
      let changed = false;

      for (const key of Object.keys(nextValues)) {
        const isActive = Boolean(touchedRef.current[key] || errorsRef.current[key]);
        if (!isActive) {
          continue;
        }

        const msg = validateField(schema, nextValues, key);
        if ((nextErrors[key] || '') !== msg) {
          if (msg) {
            nextErrors[key] = msg;
          } else {
            delete nextErrors[key];
          }
          changed = true;
        }
      }

      if (changed) {
        errorsRef.current = nextErrors;
        setErrors(nextErrors);
      }
    },
    [schema],
  );

  const handleBlur = useCallback(
    fieldName => {
      const nextTouched = { ...touchedRef.current, [fieldName]: true };
      touchedRef.current = nextTouched;
      setTouched(nextTouched);

      const msg = validateField(schema, valuesRef.current, fieldName);
      if ((errorsRef.current[fieldName] || '') !== msg) {
        const nextErrors = { ...errorsRef.current };
        if (msg) {
          nextErrors[fieldName] = msg;
        } else {
          delete nextErrors[fieldName];
        }
        errorsRef.current = nextErrors;
        setErrors(nextErrors);
      }
    },
    [schema],
  );

  const validateAll = useCallback(() => {
    const allTouched = {};
    for (const key of Object.keys(valuesRef.current)) {
      allTouched[key] = true;
    }
    touchedRef.current = allTouched;
    setTouched(allTouched);

    const result = validateWithSchema(schema, valuesRef.current);
    errorsRef.current = result.errors;
    setErrors(result.errors);
    return result;
  }, [schema]);

  const resetForm = useCallback(() => {
    valuesRef.current = initialValues;
    errorsRef.current = {};
    touchedRef.current = {};
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    setFieldValue,
    handleBlur,
    validateAll,
    resetForm,
  };
}
