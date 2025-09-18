import networkApi from ".";

const injectEndpoints = networkApi.injectEndpoints({
    endpoints: (builder) => ({
        publicTime: builder.query({
            query: () => ({
                url: "/api/v2/public/time",
                method: "GET"
            }),
        }),
    })
})

export const { usePublicTimeQuery } = injectEndpoints