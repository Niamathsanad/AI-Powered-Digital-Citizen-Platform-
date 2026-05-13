/**
 * useAuth Hook
 * Manages authentication state across the app
 */

import { useState, useEffect, useCallback } from 'react'
import { authApi, getToken, removeToken } from '@/lib/api'
import type { User, LoginCredentials, RegisterData } from '@/types'

interface AuthState {
    user: User | null
    isLoading: boolean
    isAuthenticated: boolean
    error: string | null
}

export function useAuth() {
    const [state, setState] = useState<AuthState>({
        user: null,
        isLoading: true,
        isAuthenticated: false,
        error: null,
    })

    // Check for existing token on mount
    useEffect(() => {
        const token = getToken()
        if (token) {
            // In a real app, validate token with backend
            setState(prev => ({
                ...prev,
                isAuthenticated: true,
                isLoading: false,
                // Mock user for demo
                user: {
                    id: 1,
                    email: 'demo@afghan.gov.af',
                    role: 'citizen',
                    is_active: true,
                    is_verified: true,
                    created_at: new Date().toISOString(),
                },
            }))
        } else {
            setState(prev => ({ ...prev, isLoading: false }))
        }
    }, [])

    const login = useCallback(async (credentials: LoginCredentials) => {
        setState(prev => ({ ...prev, isLoading: true, error: null }))
        try {
            await authApi.login(credentials)
            setState(prev => ({
                ...prev,
                isAuthenticated: true,
                isLoading: false,
                user: {
                    id: 1,
                    email: credentials.email,
                    role: 'citizen',
                    is_active: true,
                    is_verified: true,
                    created_at: new Date().toISOString(),
                },
            }))
            return true
        } catch (error) {
            setState(prev => ({
                ...prev,
                isLoading: false,
                error: error instanceof Error ? error.message : 'Login failed',
            }))
            return false
        }
    }, [])

    const register = useCallback(async (data: RegisterData) => {
        setState(prev => ({ ...prev, isLoading: true, error: null }))
        try {
            await authApi.register(data)
            setState(prev => ({ ...prev, isLoading: false }))
            return true
        } catch (error) {
            setState(prev => ({
                ...prev,
                isLoading: false,
                error: error instanceof Error ? error.message : 'Registration failed',
            }))
            return false
        }
    }, [])

    const logout = useCallback(() => {
        authApi.logout()
        setState({
            user: null,
            isLoading: false,
            isAuthenticated: false,
            error: null,
        })
    }, [])

    const clearError = useCallback(() => {
        setState(prev => ({ ...prev, error: null }))
    }, [])

    return {
        ...state,
        login,
        register,
        logout,
        clearError,
    }
}
