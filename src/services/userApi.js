import { createApi } from '@reduxjs/toolkit/query/react'
import { baseQueryWithReAuth } from './baseQuery'

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: baseQueryWithReAuth,
  tagTypes: ['Users'],
  endpoints: (builder) => ({
    getUsers: builder.query({
        query: ()=> '/users',
        providesTags: ['Users']
    }),
    createUsers: builder.mutation({
        query: (userData)=>({
            url: '/create',
            method: "POST",
            body: userData
        }),
        invalidatesTags: ['Users']
    }),
    updateUsers: builder.mutation({
        query: ({id, ...data})=>({
            url: `/update/${id}`,
            method: "PUT",
            body: data
        }),
        invalidatesTags: ['Users']
    })
  }),
})

export const { useCreateUsersMutation, useGetUsersQuery, useUpdateUsersMutation } = usersApi