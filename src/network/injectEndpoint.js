import networkApi from '.';

const injectEndpoints = networkApi.injectEndpoints({
  endpoints: builder => ({
    publicTime: builder.query({
      //
      query: () => ({
        url: '/api/v2/public/time',
        method: 'GET',
      }),
    }),
    mixOrderPlaceOrder: builder.mutation({
      // 下单
      query: args => ({
        url: '/api/v2/mix/order/place-order',
        method: 'POST',
        body: args,
      }),
    }),
    mixAccountSetLeverage: builder.mutation({
      // 杠杆
      query: args => ({
        url: '/api/v2/mix/account/set-leverage',
        method: 'POST',
        body: args,
      }),
    }),
    mixMarketContracts: builder.query({
      // 获取合约信息
      query: args => ({
        url: '/api/v2/mix/market/contracts',
        method: 'GET',
        body: args,
      }),
    }),
  }),
});

export const {
  usePublicTimeQuery,
  useMixOrderPlaceOrderMutation,
  useMixAccountSetLeverageMutation,
  useMixMarketContractsQuery,
} = injectEndpoints;
