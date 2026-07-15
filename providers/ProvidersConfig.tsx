import { FC, ReactNode } from "react";
import { ReduxProvider } from "./ReduxProvider";

interface Props {
  children: ReactNode
}

const ProvidersConfig: FC<Props> = ({children}) => {
    return (
        <ReduxProvider>{children}</ReduxProvider>
    )
}

export default ProvidersConfig