'use client'

import { Settings, FileText, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu'
import { useEffect, useState } from 'react'

interface ChatHeaderProps {
  uploadedPdfName?: string
}

export function ChatHeader({ uploadedPdfName }: ChatHeaderProps) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  console.log('this is theme', theme)
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-xl font-semibold text-foreground">RAG Assistant</h1>
          <div className="flex items-center gap-2">
            <p className="text-sm text-muted-foreground">Ask questions from your knowledge base</p>
            {uploadedPdfName && (
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10">
                <FileText className="w-3 h-3 text-primary" />
                <span className="text-xs text-primary font-medium truncate max-w-xs">
                  {uploadedPdfName}
                </span>
              </div>
            )}
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Theme</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={theme === 'light'}
              onCheckedChange={() => setTheme('light')}
            >
              <Sun className="w-4 h-4 mr-2" />
              Light Mode
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={theme === 'dark'}
              onCheckedChange={() => setTheme('dark')}
            >
              <Moon className="w-4 h-4 mr-2" />
              Dark Mode
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
