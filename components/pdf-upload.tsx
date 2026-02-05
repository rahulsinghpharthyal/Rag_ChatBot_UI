'use client'

import React from "react"

import { useState, useRef } from 'react'
import { Upload, FileText, X, Loader2, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface UploadedPdf {
  file: File
  name: string
  size: number
  uploadedAt: Date
}

interface PdfUploadProps {
  onUploadSuccess: (pdf: UploadedPdf) => void
  disabled?: boolean
}

export function PdfUpload({ onUploadSuccess, disabled }: PdfUploadProps) {
  const [uploadedPdf, setUploadedPdf] = useState<UploadedPdf | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.includes('pdf')) {
      setUploadError('Please upload a PDF file')
      return
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      setUploadError('File size must be less than 10MB')
      return
    }

    setUploadError(null)
    setIsUploading(true)

    try {
      // Create FormData for file upload
      const formData = new FormData()
      formData.append('pdf', file)

      // Send to your backend API endpoint
      const response = await fetch('http://localhost:8000/rag/upload', {
        method: 'POST',
        body: formData
      })

      if (!response.ok) {
        throw new Error('Failed to upload PDF')
      }

      const data = await response.json()

      const pdfData: UploadedPdf = {
        file,
        name: file.name,
        size: file.size,
        uploadedAt: new Date()
      }

      setUploadedPdf(pdfData)
      onUploadSuccess(pdfData)
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Upload failed')
      setIsUploading(false)
    } finally {
      setIsUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleRemove = () => {
    setUploadedPdf(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
  }

  if (uploadedPdf) {
    return (
      <div className="border border-border rounded-lg p-4 bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="font-medium text-foreground text-sm truncate">
                {uploadedPdf.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatFileSize(uploadedPdf.size)}
              </p>
            </div>
            <div className="flex items-center gap-1 ml-auto pl-2">
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-xs text-green-500">Uploaded</span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRemove}
            disabled={disabled}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Remove PDF"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <div className="border-2 border-dashed border-border rounded-lg p-6 bg-card/30 transition-colors hover:bg-card/50 hover:border-primary/50">
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={handleFileSelect}
          disabled={disabled || isUploading}
          className="hidden"
          aria-label="Upload PDF file"
        />

        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || isUploading}
          className="w-full flex flex-col items-center justify-center gap-3 cursor-pointer group"
        >
          {isUploading ? (
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          ) : (
            <Upload className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
          )}
          <div className="text-center">
            <p className="font-medium text-foreground text-sm">
              {isUploading ? 'Processing PDF...' : 'Click to upload PDF'}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {isUploading ? 'Chunking and embedding content...' : 'or drag and drop (max 10MB)'}
            </p>
          </div>
        </button>
      </div>

      {uploadError && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
          <X className="w-4 h-4 text-destructive" />
          <p className="text-sm text-destructive">{uploadError}</p>
        </div>
      )}
    </div>
  )
}
