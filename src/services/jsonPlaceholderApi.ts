import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import type {PostApiProps, PostProps} from "../types/posts.ts";

export const jsonPlaceholderApi = createApi({
    reducerPath: 'jsonPlaceholderApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com/' }),
    endpoints: (builder) => ({
        getPosts: builder.query<PostApiProps[], void>({
            query: () => `posts`,
        }),
        addPosts: builder.mutation<PostApiProps[], PostProps>({
            query: (body) => ({
                url: `posts`,
                method: 'POST',
                body
            }),
        }),
    })
})

export const {useGetPostsQuery, useAddPostsMutation} = jsonPlaceholderApi