import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const Languages = () => {
  const [open, setOpen] = useState(null)
  const firstRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    // ensure the page opens scrolled to the top and first card is visible
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => {
      if (firstRef.current) {
        firstRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
        // offset for sticky navbar
        window.scrollBy({ top: -80, behavior: 'smooth' })
        firstRef.current.focus()
      } else {
        const el = document.getElementById('languages')
        if (el) el.focus()
      }
    }, 150)
  }, [])

  const langs = [
    {
      code: 'py',
      name: 'Python',
      emoji: '🐍',
      downloadUrl: 'https://www.python.org/downloads/',
      install: [
        'Windows: Download installer from python.org and run it. Check "Add Python to PATH".',
        'macOS: brew install python (or use installer from python.org).',
        'Linux: sudo apt install python3 (Debian/Ubuntu) or use distro package manager.',
      ],
      run: 'python filename.py',
      hello: "print(\"Hello, World!\")",
      description: 'High-level interpreted language popular for scripting, automation, and ML.',
    },
    {
      code: 'js',
      name: 'JavaScript (Node.js)',
      emoji: '⚡',
      downloadUrl: 'https://nodejs.org/en/download/',
      install: [
        'Windows/macOS: Download Node installer from nodejs.org.',
        'macOS: or install via Homebrew: brew install node',
        'Linux: use distro packages or nvm to manage versions (recommended).',
      ],
      run: 'node filename.js',
      hello: "console.log('Hello, World!')",
      description: 'Runtime for JavaScript used for server-side and tooling (Node.js).',
    },
    {
      code: 'java',
      name: 'Java',
      emoji: '☕',
      downloadUrl: 'https://adoptium.net/',
      install: [
        'Download a JDK (e.g., Temurin) and set JAVA_HOME.',
        'Windows: use installer and set environment variables.',
        'macOS/Linux: use package manager or installer.',
      ],
      run: 'javac Hello.java && java Hello',
      hello: 'public class Hello {\n  public static void main(String[] args) {\n    System.out.println("Hello, World!");\n  }\n}',
      description: 'Compiled language running on the JVM; used for enterprise apps and Android (via Kotlin interop).',
    },
    {
      code: 'cs',
      name: 'C#',
      emoji: '🔷',
      downloadUrl: 'https://dotnet.microsoft.com/download',
      install: [
        'Install .NET SDK from Microsoft site.',
        'Use dotnet CLI to create/run projects: dotnet new console',
      ],
      run: 'dotnet run',
      hello: 'using System;\nclass Program {\n  static void Main() { Console.WriteLine("Hello, World!"); }\n}',
      description: 'Modern language from Microsoft for web, desktop, and game development.',
    },
    {
      code: 'cpp',
      name: 'C++',
      emoji: '🔥',
      downloadUrl: 'https://gcc.gnu.org/ (or use MSVC on Windows)',
      install: [
        'Windows: Install Visual Studio or build tools (MSVC) or install mingw-w64.',
        'macOS: Xcode command line tools (clang).',
        'Linux: sudo apt install build-essential (GCC).',
      ],
      run: 'g++ -o program file.cpp && ./program',
      hello: '#include <iostream>\nint main() { std::cout << "Hello, World!"; return 0; }',
      description: 'Compiled systems language used for performance-critical applications.',
    },
    {
      code: 'go',
      name: 'Go',
      emoji: '🌀',
      downloadUrl: 'https://go.dev/dl/',
      install: [
        'Download and install from go.dev or use package managers.',
        'Verify with go version.',
      ],
      run: 'go run file.go',
      hello: 'package main\nimport "fmt"\nfunc main() { fmt.Println("Hello, World!") }',
      description: 'Compiled language from Google designed for simplicity and concurrency.',
    },
    {
      code: 'rb',
      name: 'Ruby',
      emoji: '💎',
      downloadUrl: 'https://www.ruby-lang.org/en/downloads/',
      install: [
        'Use rbenv or rvm for version management (recommended).',
        'Or use system package manager.',
      ],
      run: 'ruby file.rb',
      hello: 'puts "Hello, World!"',
      description: 'Dynamic language focused on developer happiness and web development (Rails).',
    },
    {
      code: 'rs',
      name: 'Rust',
      emoji: '🦀',
      downloadUrl: 'https://www.rust-lang.org/tools/install',
      install: [
        'Install via rustup: curl --proto "=https" --tlsv1.2 -sSf https://sh.rustup.rs | sh',
        'Then use cargo to build/run projects.',
      ],
      run: 'cargo run',
      hello: 'fn main() { println!("Hello, World!"); }',
      description: 'Safe systems programming language emphasizing performance and memory safety.',
    },
    {
      code: 'php',
      name: 'PHP',
      emoji: '🐘',
      downloadUrl: 'https://www.php.net/downloads',
      install: [
        'Install via package manager or download from php.net.',
        'Use Composer for dependency management (https://getcomposer.org/).',
      ],
      run: 'php file.php',
      hello: 'echo "Hello, World!";',
      description: 'Server-side scripting language widely used for web development.',
    },
    {
      code: 'kt',
      name: 'Kotlin',
      emoji: '🔶',
      downloadUrl: 'https://kotlinlang.org/',
      install: [
        'Use IntelliJ or the Kotlin compiler, or use Gradle/Maven for projects.',
      ],
      run: 'kotlinc hello.kt -include-runtime -d hello.jar && java -jar hello.jar',
      hello: 'fun main() { println("Hello, World!") }',
      description: 'Modern language for JVM and Android development with concise syntax.',
    },
    {
      code: 'ts',
      name: 'TypeScript',
      emoji: '🟦',
      downloadUrl: 'https://www.typescriptlang.org/#download-links',
      install: [
        'Requires Node.js. Install using: npm install -g typescript',
        'For scripts, you can use ts-node or compile with tsc.',
      ],
      run: 'tsc file.ts && node file.js',
      hello: 'console.log("Hello, World!")',
      description: 'Typed superset of JavaScript that compiles to plain JavaScript.',
    },
    {
      code: 'swift',
      name: 'Swift',
      emoji: '🧭',
      downloadUrl: 'https://swift.org/download/',
      install: [
        'Download from swift.org or use Xcode on macOS.',
        'Verify with swift --version.',
      ],
      run: 'swift file.swift',
      hello: 'print("Hello, World!")',
      description: 'Modern language for iOS/macOS and systems programming with a friendly syntax.',
    },
    {
      code: 'scala',
      name: 'Scala',
      emoji: '🔷',
      downloadUrl: 'https://www.scala-lang.org/download/',
      install: [
        'Install via SDKMAN or your package manager.',
        'Use sbt or scala commandline for building and running.',
      ],
      run: 'scalac Hello.scala && scala Hello',
      hello: 'object Hello extends App { println("Hello, World!") }',
      description: 'JVM language combining object-oriented and functional programming.',
    },
    {
      code: 'dart',
      name: 'Dart',
      emoji: '🎯',
      downloadUrl: 'https://dart.dev/get-dart',
      install: [
        'Install via package manager or use the official installer from dart.dev.',
        'Flutter includes Dart for mobile/web development workflows.',
      ],
      run: 'dart run file.dart',
      hello: 'void main() { print("Hello, World!"); }',
      description: 'Language optimized for UI; used by Flutter for cross-platform apps.',
    },
    {
      code: 'r',
      name: 'R',
      emoji: '📊',
      downloadUrl: 'https://cran.r-project.org/',
      install: [
        'Install from CRAN or use package managers (homebrew, apt).',
        'Use RStudio for an IDE workflow.',
      ],
      run: 'Rscript file.R',
      hello: 'print("Hello, World!")',
      description: 'Language for statistics and data analysis with extensive libraries.',
    },
    {
      code: 'sh',
      name: 'Bash (Shell)',
      emoji: '💻',
      downloadUrl: 'https://www.gnu.org/software/bash/',
      install: [
        'Most Unix-like systems include bash by default.',
        'Windows users can use WSL, Git Bash, or install via MSYS2.',
      ],
      run: 'bash script.sh',
      hello: 'echo "Hello, World!"',
      description: 'Shell scripting language used for automation and system tasks.',
    },
    {
      code: 'hs',
      name: 'Haskell',
      emoji: 'λ',
      downloadUrl: 'https://www.haskell.org/ghc/',
      install: [
        'Install GHC and Cabal or use the Haskell toolchain (ghcup).',
        'Use stack or cabal for project management.',
      ],
      run: 'runhaskell file.hs',
      hello: 'main = putStrLn "Hello, World!"',
      description: 'Purely functional programming language emphasizing correctness.',
    },
    {
      code: 'ex',
      name: 'Elixir',
      emoji: '✨',
      downloadUrl: 'https://elixir-lang.org/install.html',
      install: [
        'Use prebuilt packages or asdf for version management.',
        'Install Erlang/OTP first (Elixir runs on Erlang VM).',
      ],
      run: 'elixir file.exs',
      hello: 'IO.puts "Hello, World!"',
      description: 'Functional, concurrent language built on the Erlang VM.',
    },
  ]

  return (

    
    <section className="py-12" id="languages" tabIndex="-1">
      <div className="container mx-auto">
        <div className="flex items-start justify-between mb-2">
          <h2 className="text-2xl font-bold">Programming Languages & Setup Guide</h2>
          <button
            onClick={() => navigate('/')}
            aria-label="Back to Home"
            className="text-lg bg-neutral-800 text-white px-3 py-1 rounded cursor-pointer hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/40 transition ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            ✕
          </button>
        </div>
        <p className="mb-6 text-neutral-400">Click any language to view download, install, run commands, and a sample snippet.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {langs.map((l, index) => (
            <div key={l.code} ref={index === 0 ? firstRef : null} tabIndex={0} className="p-4 border rounded relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{l.emoji}</div>
                  <div>
                    <div className="font-semibold">{l.name}</div>
                    <div className="text-sm text-neutral-400">Code: {l.code.toUpperCase()}</div>
                  </div>
                </div>
                <button
                  className="text-sm px-3 py-1 bg-neutral-800 rounded text-white cursor-pointer glow-animate hover:shadow-lg hover:shadow-orange-500/40 transition ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2"
                  onClick={() => setOpen(open === l.code ? null : l.code)}
                >
                  {open === l.code ? 'Hide' : 'Details'}
                </button>
              </div>

              {open === l.code && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-neutral-900 p-4 rounded shadow-lg z-50 text-sm text-neutral-300 max-h-64 overflow-auto">
                  <button className="absolute right-2 top-2 text-xs bg-neutral-800 px-2 py-1 rounded cursor-pointer hover:bg-orange-500 hover:shadow-lg hover:shadow-orange-500/40 transition ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-orange-400" onClick={() => setOpen(null)}>Close</button>
                  <div className="mb-2"><strong>Description:</strong> {l.description}</div>
                  <div className="mb-2"><strong>Download:</strong> <a className="text-orange-400 underline" href={l.downloadUrl} target="_blank" rel="noreferrer">{l.downloadUrl}</a></div>
                  <div className="mb-2"><strong>Install:</strong>
                    <ul className="list-disc list-inside">
                      {l.install.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="mb-2"><strong>How to run:</strong> <code className="bg-neutral-900 px-2 py-1 rounded">{l.run}</code></div>
                  <div className="mb-2"><strong>Sample:</strong>
                    <pre className="bg-neutral-900 p-3 rounded mt-2 overflow-auto text-xs"><code>{l.hello}</code></pre>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 text-sm text-neutral-400">
          <h3 className="font-semibold mb-2">General notes</h3>
          <ul className="list-disc list-inside">
            <li>For version management (Node, Python, Ruby, etc.) use tools like nvm, pyenv, rbenv to manage multiple versions cleanly.</li>
            <li>Always follow official docs for platform-specific instructions (links provided above).</li>
            <li>Use package managers (pip, npm, cargo, gem, composer) to install libraries and dependencies.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Languages
