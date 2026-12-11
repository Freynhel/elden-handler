import { useCallback, useEffect, useState } from "react";

function readStoredSet(storageKey) {
	try {
		const storedValue = localStorage.getItem(storageKey);
		return storedValue ? new Set(JSON.parse(storedValue)) : new Set();
	} catch {
		return new Set();
	}
}

export function useStoredSet(storageKey) {
	const [values, setValues] = useState(() => readStoredSet(storageKey));

	useEffect(() => {
		try {
			localStorage.setItem(storageKey, JSON.stringify([...values]));
		} catch {
			// Private browsing or a full quota: progress simply lives in memory for this visit.
		}
	}, [storageKey, values]);

	const setIncluded = useCallback((value, isIncluded) => {
		setValues((previousValues) => {
			const nextValues = new Set(previousValues);

			if (isIncluded) {
				nextValues.add(value);
			} else {
				nextValues.delete(value);
			}

			return nextValues;
		});
	}, []);

	const clear = useCallback(() => setValues(new Set()), []);

	return { values, setIncluded, clear };
}
