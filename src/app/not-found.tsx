import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center px-6 pb-16 pt-28">
      <div className="max-w-lg text-center">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="mt-3 font-montserrat text-5xl font-bold text-foreground md:text-6xl">
          Page not found
        </h1>
        <p className="mt-4 text-lg text-text-secondary">
          The page you are looking for does not exist or has moved. Try the
          home page or browse the featured case studies.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            Return home
          </Link>
          <Link href="/#projects" className="btn-outline">
            View projects
          </Link>
        </div>
      </div>
    </div>
  );
}
