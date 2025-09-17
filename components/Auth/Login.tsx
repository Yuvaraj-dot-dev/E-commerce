'use client'

import { useRouter } from 'next/router'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useMutation } from '@tanstack/react-query'
import { loginUser as loginUserAction } from '@/store/user/UserSlice'

const Login = () => {
    const router = useRouter()
    const dispatch = useDispatch()

    const [formData, setFormData] = useState<{ username: string; password: string }>({
        username: '',
        password: '',
    })

    const [errorMessage, setErrorMessage] = useState<string | null>(null)

    const { mutate, isPending, isError } = useMutation({
        mutationFn: async () => {
            const response = await fetch('https://dummyjson.com/user/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    expiresInMins: 30,
                }),
            })

            if (!response.ok) {
                const err = await response.json()
                throw new Error(err.message || 'Invalid credentials')
            }

            const data = await response.json()
            return data
        },
        onSuccess: (data) => {
            dispatch(loginUserAction(data))

            // Optional: Save token to localStorage
            localStorage.setItem('token', data.token)

            router.push('/') // Redirect after login
        },
        onError: (error: any) => {
            setErrorMessage(error.message || 'Login failed')
            console.error('Login error:', error)
        },
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        // Basic validation
        if (!formData.username || !formData.password) {
            setErrorMessage('Username and password are required')
            return
        }

        setErrorMessage(null)
        mutate()
    }

    return (
        <div className="h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded-lg shadow-md w-80 flex flex-col gap-4"
            >
                <h2 className="text-lg font-bold text-center">Login</h2>

                <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                        Username
                    </label>
                    <input
                        id="username"
                        type="text"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        className="mt-1 block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your username"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="mt-1 block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your password"
                    />
                </div>

                <button
                    type="submit"
                    disabled={isPending}
                    className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors"
                >
                    {isPending ? 'Logging in...' : 'Login'}
                </button>

                {isError && errorMessage && (
                    <p className="text-sm text-red-500 text-center">{errorMessage}</p>
                )}

                <div className="flex justify-center gap-1 text-sm font-medium">
                    <span className="text-black">Create an account?</span>
                    <button
                        type="button"
                        className="text-purple-600"
                        onClick={() => router.push('/signup')}
                    >
                        Sign Up
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Login
