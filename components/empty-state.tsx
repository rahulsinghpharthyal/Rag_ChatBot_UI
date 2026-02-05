import { MessageSquare } from 'lucide-react'

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-4">
      <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-full p-6">
        <MessageSquare className="w-12 h-12 text-primary" />
      </div>
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Ask your first question
        </h2>
        <p className="text-muted-foreground max-w-xs">
          Get started by asking anything from your knowledge base
        </p>
      </div>
    </div>
  )
}
