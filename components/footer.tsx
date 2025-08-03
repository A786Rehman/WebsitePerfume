import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t bg-secondary text-secondary-foreground py-8 animate-fade-in">
      <div className="container flex flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
        <p className="text-sm">&copy; {new Date().getFullYear()} Perfumebox. All rights reserved.</p>
        <nav className="flex gap-4 text-sm">
          <Link href="#" className="hover:underline underline-offset-4 transition-colors" prefetch={false}>
            Privacy Policy
          </Link>
          <Link href="#" className="hover:underline underline-offset-4 transition-colors" prefetch={false}>
            Terms of Service
          </Link>
        </nav>
      </div>
    </footer>
  )
}
