'use client'

import React, { useState } from 'react'
import { CloudArrowUpIcon, DocumentIcon } from '@heroicons/react/24/outline'

interface DocumentUploadProps {
    onUpload: (file: File, type: string) => void
}

export function DocumentUpload({ onUpload }: DocumentUploadProps) {
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [documentType, setDocumentType] = useState('tazkira')
    const [dragActive, setDragActive] = useState(false)

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true)
        } else if (e.type === 'dragleave') {
            setDragActive(false)
        }
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setSelectedFile(e.dataTransfer.files[0])
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFile(e.target.files[0])
        }
    }

    const handleUpload = () => {
        if (selectedFile) {
            onUpload(selectedFile, documentType)
            setSelectedFile(null)
        }
    }

    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-6">Upload Document</h2>

            {/* Document Type Selection */}
            <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Document Type</label>
                <select
                    value={documentType}
                    onChange={(e) => setDocumentType(e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-afghan-green"
                >
                    <option value="tazkira">Tazkira (National ID)</option>
                    <option value="passport">Passport</option>
                    <option value="birth_certificate">Birth Certificate</option>
                    <option value="education_certificate">Education Certificate</option>
                    <option value="degree">Degree</option>
                    <option value="medical_report">Medical Report</option>
                    <option value="vaccination_card">Vaccination Card</option>
                    <option value="other">Other</option>
                </select>
            </div>

            {/* Drag and Drop Area */}
            <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-8 text-center ${dragActive ? 'border-afghan-green bg-green-50' : 'border-gray-300'
                    }`}
            >
                <CloudArrowUpIcon className="w-16 h-16 mx-auto text-gray-400 mb-4" />

                {selectedFile ? (
                    <div className="flex items-center justify-center gap-2">
                        <DocumentIcon className="w-6 h-6 text-afghan-green" />
                        <span className="font-medium">{selectedFile.name}</span>
                    </div>
                ) : (
                    <>
                        <p className="text-lg mb-2">Drag and drop your document here</p>
                        <p className="text-sm text-gray-500 mb-4">or</p>
                        <label className="cursor-pointer">
                            <span className="px-6 py-2 bg-afghan-green text-white rounded-lg hover:bg-green-700 inline-block">
                                Browse Files
                            </span>
                            <input
                                type="file"
                                onChange={handleFileChange}
                                accept=".pdf,.jpg,.jpeg,.png,.docx"
                                className="hidden"
                            />
                        </label>
                    </>
                )}
            </div>

            {/* File Info */}
            {selectedFile && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">
                        <strong>File:</strong> {selectedFile.name}
                    </p>
                    <p className="text-sm text-gray-600">
                        <strong>Size:</strong> {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                    <p className="text-sm text-gray-600">
                        <strong>Type:</strong> {selectedFile.type}
                    </p>
                </div>
            )}

            {/* Upload Button */}
            <button
                onClick={handleUpload}
                disabled={!selectedFile}
                className={`w-full mt-6 px-6 py-3 rounded-lg font-semibold ${selectedFile
                        ? 'bg-afghan-green text-white hover:bg-green-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
            >
                Upload Document
            </button>

            {/* Supported Formats */}
            <p className="mt-4 text-sm text-gray-500 text-center">
                Supported formats: PDF, JPG, PNG, DOCX (Max 10MB)
            </p>
        </div>
    )
}
