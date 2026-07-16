import { Suspense } from "react"
import { CurrenciesNavbar } from "@/modules/currencies/components/CurrenciesNavbar"

export default function CurrenciesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <section>
      <Suspense>
        <CurrenciesNavbar />
      </Suspense>
    {children}
    </section>
}