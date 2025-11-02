import { ImageConverter } from "@/components/image-converter";
import { Github } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <header className="px-4 lg:px-6 h-14 flex items-center sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <a className="flex items-center justify-center" href="#">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 text-accent"
          >
            <path d="M12 22h-1a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1a2 2 0 0 0 2-2V4a2 2h2a2 2 0 0 1 2 2v1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-1a2 2 0 0 0-2 2v1a2 2 0 0 1-2 2Z" />
            <path d="M10 8v8" />
            <path d="m14 12-4-2" />
            <path d="m14 12-4 2" />
          </svg>
          <span className="sr-only">FluxConvert</span>
        </a>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <a
            className="text-sm font-medium hover:text-accent transition-colors"
            href="https://github.com/firebase/genkit/tree/main/samples/nextjs-ffmpeg"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Repository"
          >
            <Github className="h-5 w-5" />
          </a>
        </nav>
      </header>
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="text-center max-w-2xl mx-auto w-full">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline font-bold tracking-tighter mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            FluxConvert
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Seamlessly convert your images to any format. Fast, futuristic, and
            flawless.
          </p>
          <ImageConverter />
        </div>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} FluxConvert. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <a className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </a>
          <a className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </a>
        </nav>
      </footer>
    </div>
  );
}
