import { Suspense } from 'react'
import { CurrenciesTable } from '../components/CurrenciesTable'

const CurrenciesList = () => {
  return (
    <div className="flex flex-1 items-start justify-center pt-3 px-4 font-sans">
          <Suspense fallback={<p className="text-sm text-muted-foreground">درحال بارگزاری...</p>}>
            <CurrenciesTable />
          </Suspense>
        </div>
  )
}

export default CurrenciesList