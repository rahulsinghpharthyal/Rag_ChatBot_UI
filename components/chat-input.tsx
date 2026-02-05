'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Send, Paperclip, Loader2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ChatInputProps {
  onSend: (message: string) => void
  onPdfUpload?: (file: File) => Promise<void>
  onClearPdf?: () => void
  disabled?: boolean
  placeholder?: string
  uploadedPdfName?: string
}

export function ChatInput({
  onSend,
  onPdfUpload,
  onClearPdf,
  disabled = false,
  placeholder = 'Ask anything…',
  uploadedPdfName,
}: ChatInputProps) {
  const [input, setInput] = useState('')
  const [isUploadingPdf, setIsUploadingPdf] = useState(false)

  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  /* ----------------------------------------
   * Auto-resize textarea
   * --------------------------------------*/
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        120
      )}px`
    }
  }, [input])

  /* ----------------------------------------
   * Submit message
   * --------------------------------------*/
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || disabled) return

    onSend(input.trim())
    setInput('')

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  /* ----------------------------------------
   * Enter to send
   * --------------------------------------*/
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e as any)
    }
  }

  /* ----------------------------------------
   * PDF upload
   * --------------------------------------*/
  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0]
    if (!file || !onPdfUpload) return

    setIsUploadingPdf(true)
    try {
      await onPdfUpload(file)
    } finally {
      setIsUploadingPdf(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  /* ----------------------------------------
   * Clear PDF (back to general chat)
   * --------------------------------------*/
  const handleClearPdf = () => {
    onClearPdf?.()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-border bg-background/95 backdrop-blur p-4 sticky bottom-0"
    >
      <div className="max-w-4xl mx-auto">
        {/* PDF indicator */}
        {uploadedPdfName && (
          <div className="flex items-center gap-2 mb-3 px-3 py-2 bg-card rounded-lg border border-primary/20">
            <Paperclip className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium truncate flex-1">
              {uploadedPdfName}
            </span>

            <button
              type="button"
              onClick={handleClearPdf}
              className="p-1 rounded hover:bg-muted"
              aria-label="Clear PDF"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        )}

        <div className="flex gap-3 items-end">
          {/* Upload PDF */}
          <button
            type="button"
            onClick={handleUploadClick}
            disabled={disabled || isUploadingPdf}
            className={cn(
              'shrink-0 p-2 rounded-lg',
              'text-muted-foreground hover:text-foreground',
              'hover:bg-card border border-transparent hover:border-border',
              'transition-colors',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
          >
            {isUploadingPdf ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Paperclip className="w-5 h-5" />
            )}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* Message box */}
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            rows={1}
            className={cn(
              'flex-1 bg-input border border-border rounded-lg px-4 py-3',
              'text-sm resize-none overflow-hidden',
              'focus:outline-none focus:ring-2 focus:ring-primary/50',
              'disabled:opacity-50'
            )}
          />

          {/* Send */}
          <Button
            type="submit"
            size="icon"
            disabled={disabled || !input.trim()}
            className='cursor-pointer'
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </form>
  )
}
