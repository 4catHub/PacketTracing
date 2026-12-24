import { Link } from "wouter";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-heading" className="mx-auto max-w-xl px-4 py-16 text-center sm:py-24">
      <h1 id="not-found-heading" className="text-xl font-semibold sm:text-2xl">
        <span className="mb-4 block font-mono text-7xl font-bold tracking-tighter text-primary sm:text-9xl">404</span>
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-3 text-sm text-muted-foreground sm:text-base">주소를 확인하거나 홈에서 콘텐츠를 찾아보세요.</p>
      <Link href="/" className={buttonVariants({ variant: "outline", className: "mt-6" })}>홈으로 돌아가기</Link>
    </section>
  );
}
