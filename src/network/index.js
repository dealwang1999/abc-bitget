import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
const baseQuery = async (args, api, extraOptions) => {
  console.log('aaaa===', args);
  const query = fetchBaseQuery({
    baseUrl: 'https://api.bitget.com',
    prepareHeaders: (headers, { getState }) => {
      headers.set('ACCESS-KEY', 'bg_eab81740714d434b8e001dda6b35f526');
      headers.set(
        'ACCESS-SIGN',
        '52adc76d77a4be0a741e0ba3a31896692f879662c9504161a664672cc4571932'
      );
      headers.set('ACCESS-TIMESTAMP', Math.round(new Date()));
      headers.set('ACCESS-PASSPHRASE', 'dealwang');
      headers.set('Content-Type', 'application/json');
      headers.set('locale', 'zh-CN');
      return headers;
    },
  });
  return query(args, api, extraOptions);
};

const networkApi = createApi({
  reducerPath: 'network',
  baseQuery: baseQuery,
  endpoints: () => ({}),
});

export default networkApi;
