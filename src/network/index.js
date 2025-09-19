import { AccessKey, AccessPassphrase, ProxyBaseUrl } from '@/constants';
import CheckSign from '@/utils/checkSign';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
const baseQuery = async (args, api, extraOptions) => {
  const timestamp = Math.round(new Date());
  const sign = CheckSign.generate(timestamp, args.method, args.url, null, args.body);
  const query = fetchBaseQuery({
    baseUrl: ProxyBaseUrl,
    prepareHeaders: (headers, { getState }) => {
      headers.set('ACCESS-KEY', AccessKey);
      headers.set('ACCESS-SIGN', sign);
      headers.set('ACCESS-TIMESTAMP', timestamp);
      headers.set('ACCESS-PASSPHRASE', AccessPassphrase);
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
