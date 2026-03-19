// ============================================
// useFetch — Custom React Hook
// ============================================
// A reusable hook for fetching data from the API.
// Returns { data, loading, error } states.

import { useState, useEffect } from 'react';

/**
 * Fetches data from the given URL.
 * @param {string} url - The API endpoint to fetch from.
 * @returns {{ data: any, loading: boolean, error: string|null }}
 */
export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Create an AbortController to cancel fetch on unmount
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const json = await response.json();
        setData(json.data);
      } catch (err) {
        // Don't set error if the fetch was aborted
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Cleanup: abort fetch on unmount
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}
