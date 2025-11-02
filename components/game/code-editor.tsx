"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

interface CodeEditorProps {
  code: string
  setCode: (code: string) => void
  language: string
  onSubmit: () => void
  isSubmitting: boolean
  testResults: any
}

export function CodeEditor({ code, setCode, language, onSubmit, isSubmitting, testResults }: CodeEditorProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const LANGUAGE_TEMPLATES = {
    python: '# Write your Python code here\nprint("Hello World")',
    javascript: '// Write your JavaScript code here\nconsole.log("Hello World")',
    cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Hello World";\n    return 0;\n}',
    java: 'public class Solution {\n    public static void main(String[] args) {\n        System.out.println("Hello World");\n    }\n}',
    csharp:
      'using System;\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello World");\n    }\n}',
    c: '#include <stdio.h>\nint main() {\n    printf("Hello World");\n    return 0;\n}',
    go: 'package main\nimport "fmt"\nfunc main() {\n    fmt.Println("Hello World")\n}',
  }

  return (
    <Card className="h-full bg-card border-primary/30 flex flex-col overflow-hidden pixel-border glow-primary">
      <div className="border-b border-primary/30 p-4 flex items-center justify-between bg-card/50">
        <Badge variant="outline" className="border-primary text-primary font-pixel text-xs">
          {language.charAt(0).toUpperCase() + language.slice(1)}
        </Badge>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={handleCopy}
            className="text-muted hover:text-primary font-pixel text-xs hover-lift"
          >
            {copied ? "✓ COPIED!" : "📋 COPY"}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setCode(LANGUAGE_TEMPLATES[language as keyof typeof LANGUAGE_TEMPLATES] || "")}
            className="text-muted hover:text-accent font-pixel text-xs hover-lift"
          >
            🔄 RESET
          </Button>
        </div>
      </div>

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="flex-1 bg-input text-foreground p-4 font-mono text-sm resize-none focus:outline-none border-none"
        placeholder="Write your code here..."
        spellCheck="false"
      />

      {testResults && (
        <div
          className={`border-t p-4 font-pixel text-xs ${
            testResults.passed
              ? "bg-primary/10 border-primary text-primary glow-text"
              : "bg-destructive/10 border-destructive text-destructive"
          }`}
        >
          <p className="font-pixel">{testResults.message}</p>
          {testResults.output && <pre className="text-xs mt-2 overflow-auto max-h-20">{testResults.output}</pre>}
        </div>
      )}

      <div className="border-t border-primary/30 p-4">
        <Button
          onClick={onSubmit}
          disabled={isSubmitting || !code.trim()}
          className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-pixel text-xs hover-lift pixel-border glow-primary"
        >
          {isSubmitting ? "▓▓ CHECKING ▓▓" : "▶️ SUBMIT CODE"}
        </Button>
      </div>
    </Card>
  )
}
