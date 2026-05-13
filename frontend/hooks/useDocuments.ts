/**
 * useDocuments Hook
 * Manages document upload, listing, and operations
 */

import { useState, useCallback } from 'react'
import { documentsApi } from '@/lib/api'
import type { Document, DocumentType } from '@/types'

export function useDocuments() {
    const [documents, setDocuments] = useState<Document[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [uploadProgress, setUploadProgress] = useState(0)
    const [error, setError] = useState<string | null>(null)

    const fetchDocuments = useCallback(async () => {
        setIsLoading(true)
        setError(null)
        try {
            const result = await documentsApi.list()
            setDocuments(result.documents)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load documents')
        } finally {
            setIsLoading(false)
        }
    }, [])

    const uploadDocument = useCallback(async (
        file: File,
        documentType: DocumentType,
        title: string
    ) => {
        setIsLoading(true)
        setError(null)
        setUploadProgress(0)

        // Simulate progress
        const progressInterval = setInterval(() => {
            setUploadProgress(prev => Math.min(prev + 15, 90))
        }, 200)

        try {
            const result = await documentsApi.upload(documentType, title, file)
            setUploadProgress(100)
            clearInterval(progressInterval)
            await fetchDocuments()
            return result
        } catch (err) {
            clearInterval(progressInterval)
            setError(err instanceof Error ? err.message : 'Upload failed')
            return null
        } finally {
            setIsLoading(false)
            setTimeout(() => setUploadProgress(0), 1000)
        }
    }, [fetchDocuments])

    const deleteDocument = useCallback(async (id: number) => {
        try {
            await documentsApi.delete(id)
            setDocuments(prev => prev.filter(d => d.id !== id))
            return true
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Delete failed')
            return false
        }
    }, [])

    const runOCR = useCallback(async (file: File) => {
        try {
            return await documentsApi.ocr(file)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'OCR failed')
            return null
        }
    }, [])

    return {
        documents,
        isLoading,
        uploadProgress,
        error,
        fetchDocuments,
        uploadDocument,
        deleteDocument,
        runOCR,
        clearError: () => setError(null),
    }
}
