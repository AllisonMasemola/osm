'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useFormSubmit } from '@/lib/hooks/useApi'
import { UserFormType } from '../../types/userUpload'
import OCR from '@/app/addons/tesseract'


export default function CreateUserPage() {
    const { submit, loading, error, errors, success, reset } = useFormSubmit<any, FormData>()
    const [extractedText, setExtractedText] = useState('');
    const [formData, setFormData] = useState<UserFormType>({
        id: 0,
        name: '',
        dob: '',
        file_upload: null,
        file_content: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const data = new FormData()
        data.append("name", formData.name)
        data.append("dob", formData.dob)

        if (formData.file_upload) {
            data.append("file_upload", formData.file_upload)
        }

        data.append("file_content", extractedText)

        await submit('/api/upload', data, 'post')
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/"
                        className="text-blue-600 dark:text-blue-400 hover:underline mb-4 inline-block"
                    >
                        ← Back to Home
                    </Link>
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        Create User
                    </h1>
                </div>

                {/* Success Message */}
                {success && (
                    <div className="mb-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                        <p className="text-green-800 dark:text-green-200 font-semibold">
                            User created successfully!
                        </p>
                        <button
                            onClick={reset}
                            className="mt-2 text-sm text-green-700 dark:text-green-300 hover:underline"
                        >
                            Create another user
                        </button>
                    </div>
                )}

                {/* Error Message */}
                {error && !errors && (
                    <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                        <p className="text-red-800 dark:text-red-200 font-semibold">
                            {error}
                        </p>
                    </div>
                )}

                {/* Form */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                    <form onSubmit={handleSubmit}>
                        {/* Name Field */}
                        <div className="mb-4">
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            >
                                Full Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                                    errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                }`}
                                placeholder="John Doe"
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                    {errors.name[0]}
                                </p>
                            )}
                        </div>

                        {/* Date of birth Field */}
                        <div className="mb-4">
                            <label
                                htmlFor="dob"
                                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                            >
                                Date of birth
                            </label>
                            <input
                                type="date"
                                id="dob"
                                name="dob"
                                value={formData.dob}
                                onChange={handleChange}
                                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                                    errors.dob ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                }`}
                                placeholder="Date of birth"
                            />
                            {errors.dob && (
                                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                                    {errors.dob[0]}
                                </p>
                            )}
                        </div>

                        {/* File Field */}
                        <input
                            type="file"
                            id="file_upload"
                            name="file_upload"
                            onChange={(e) => {
                                const file_upload = e.target.files?.[0] || null
                                setFormData(prev => ({
                                    ...prev,
                                    file_upload
                                }))
                            }}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
                                errors.file ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                            }`}
                        />
                        <OCR
                            file_upload={formData.file_upload}
                            onExtract={(text) => {
                                setExtractedText(text)
                                setFormData(prev => ({
                                    ...prev,
                                    name: text.includes("Name")
                                        ? text.split("Name")[1]?.trim()
                                        : prev.name
                                }))
                            }}
                        />

                        {extractedText && (
                            <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-700 rounded">
                                <p className="text-sm font-semibold mb-2">Extracted Text:</p>
                                <pre className="text-xs whitespace-pre-wrap">
                                    {extractedText}
                                </pre>
                            </div>
                        )}


                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition font-semibold"
                        >
                            {loading ? 'Submitting User...' : 'Submit'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
