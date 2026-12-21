'use client'
import { useEffect } from 'react'

// Wait for Next to hydrate the frame before Studio mounts its React portal.
export function Ready() {
  useEffect(() => {
    if (window.parent !== window)
      window.parent.postMessage('pietas-preview-ready', window.location.origin)
  }, [])
  return <div id="preview-root" />
}
