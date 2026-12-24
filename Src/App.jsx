import { ArrowUpRight, Code2, Github, Youtube, Music2, ExternalLink } from "lucide-react";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Separator } from "./components/ui/separator";
import byteLabLogo from "./assets/bytelab-logo.webp";
import byteLabBanner from "./assets/bytelab-banner.webp";

const languages = [
  "Luau", "C#", "C++", "HTML", "Rust", "CSS", "JavaScript",
  "TypeScript", "ShaderLab", "HLSL", "Kotlin", "Java",
  "Inno Setup", "AIDL", "Dart"
];

function SectionHeading({ eyebrow, children }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <p className="mb-1 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">{eyebrow}</p>
        <h2 className="text-xl font-semibold tracking-tight">{children}</h2>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <header className="flex h-[68px] items-center justify-between border-b border-border">
          <a href="#" className="text-sm font-semibold tracking-tight">M3OW M1X<span className="text-red-500">.</span></a>
          <nav className="flex items-center gap-5 text-sm text-muted-foreground">
            <a className="transition-colors hover:text-foreground" href="#about">About</a>
            <a className="transition-colors hover:text-foreground" href="#projects">Projects</a>
            <a className="transition-colors hover:text-foreground" href="#links">Links</a>
          </nav>
          <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
            <a href="https://github.com/LoafyHehe" target="_blank" rel="noreferrer">
              <Github className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Button>
        </header>

        <main>
          <section className="flex flex-col gap-6 py-14 sm:flex-row sm:items-center sm:py-20">
            <img
              className="h-[76px] w-[76px] rounded-full border border-border bg-card object-cover"
              src="https://avatars.githubusercontent.com/u/195250035?v=4"
              alt="Avell's GitHub profile"
            />
            <div className="min-w-0">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-red-500">Developer / @LoafyHehe</p>
              <h1 className="text-4xl font-bold tracking-[-0.055em] sm:text-5xl">Avell<span className="text-red-500">.</span></h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                I enjoy coding, creating projects, and learning new things.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button asChild size="sm">
                  <a href="https://github.com/LoafyHehe" target="_blank" rel="noreferrer">
                    <Github className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <a href="#projects">View project</a>
                </Button>
              </div>
            </div>
          </section>

          <Separator />

          <section id="about" className="scroll-mt-8 py-10">
            <SectionHeading eyebrow="01 / Profile">About</SectionHeading>
            <div className="grid gap-4 md:grid-cols-[1fr_1.15fr]">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">A little about me</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-7 text-muted-foreground">
                    I'm Avell. I like building software, working on game-related projects,
                    and exploring how applications work.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Languages I use</CardTitle>
                  <CardDescription>Languages and technologies I work with.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {languages.map((language) => (
                    <Badge key={language} variant="secondary" className="rounded-md px-2.5 py-1 font-medium">
                      {language}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </div>
          </section>

          <Separator />

          <section id="projects" className="scroll-mt-8 py-10">
            <SectionHeading eyebrow="02 / Selected work">Projects</SectionHeading>
            <Card className="overflow-hidden">
              <a href="https://github.com/LoafyHehe/ByteLab-Decompiler" target="_blank" rel="noreferrer" className="group block">
                <div className="relative overflow-hidden border-b border-border bg-black">
                  <img
                    src={byteLabBanner}
                    alt="ByteLab project banner"
                    className="block aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </div>
              </a>
              <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <img src={byteLabLogo} alt="ByteLab logo" className="h-12 w-12 rounded-lg border border-border object-cover" />
                  <div>
                    <CardTitle className="text-xl">ByteLab</CardTitle>
                    <CardDescription className="mt-1">Android · Desktop · Source analysis</CardDescription>
                  </div>
                </div>
                <Badge variant="outline" className="w-fit border-red-500/30 text-red-400">In development</Badge>
              </CardHeader>
              <CardContent>
                <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
                  A code analysis and source reconstruction workbench for inspecting applications,
                  exploring compiled files, and recovering readable source across multiple languages
                  and platforms. Includes decompilation backends, archive browsing, and security analysis.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {["Kotlin", "Rust", "C++", "Java", "Android"].map((item) => (
                    <Badge key={item} variant="secondary">{item}</Badge>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild size="sm">
                    <a href="https://github.com/LoafyHehe/ByteLab-Decompiler" target="_blank" rel="noreferrer">
                      <Github className="h-4 w-4" /> Source repository <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>

          <Separator />

          <section id="links" className="scroll-mt-8 py-10">
            <SectionHeading eyebrow="03 / Elsewhere">Find me</SectionHeading>
            <div className="grid gap-3 sm:grid-cols-3">
              <a href="https://github.com/LoafyHehe" target="_blank" rel="noreferrer" className="group">
                <Card className="transition-colors group-hover:border-foreground/30">
                  <CardContent className="flex items-center justify-between p-4">
                    <span className="flex items-center gap-3 text-sm font-medium"><Github className="h-4 w-4" /> GitHub</span>
                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>
              </a>
              <a href="https://www.youtube.com/@Avellumg" target="_blank" rel="noreferrer" className="group">
                <Card className="transition-colors group-hover:border-foreground/30">
                  <CardContent className="flex items-center justify-between p-4">
                    <span className="flex items-center gap-3 text-sm font-medium"><Youtube className="h-4 w-4" /> YouTube</span>
                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>
              </a>
              <a href="https://www.tiktok.com/@avellumg" target="_blank" rel="noreferrer" className="group">
                <Card className="transition-colors group-hover:border-foreground/30">
                  <CardContent className="flex items-center justify-between p-4">
                    <span className="flex items-center gap-3 text-sm font-medium"><Music2 className="h-4 w-4" /> TikTok</span>
                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>
              </a>
            </div>
          </section>
        </main>

        <footer className="flex flex-col gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Avell · M3OW M1X</span>
          <a href="https://github.com/LoafyHehe" target="_blank" rel="noreferrer" className="hover:text-foreground">@LoafyHehe</a>
        </footer>
      </div>
    </div>
  );
}

export default App;
