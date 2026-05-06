import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    // Set the initial value inside useEffect, wrapped in a setTimeout to avoid synchronous setState cascading warning
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    
    let isMounted = true;
    
    // Defer setting initial state to the next tick to avoid cascading renders warning
    setTimeout(() => {
        if(isMounted) setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    }, 0);

    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    
    mql.addEventListener("change", onChange)
    return () => {
        isMounted = false;
        mql.removeEventListener("change", onChange)
    }
  }, [])

  return !!isMobile
}
