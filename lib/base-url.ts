// Only call this in the browser when NEXT_PUBLIC_BASE_URL may be unset
export const getBaseUrl = () =>
  (process.env.NEXT_PUBLIC_BASE_URL || window.location.origin).replace(
    /\/$/,
    '',
  );
