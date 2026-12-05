import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

/** Open/close state for a full-screen overlay: locks page scroll, closes on Escape and on navigation. */
export function useOverlay() {
  const pathname = usePathname();
  // Remember which page the overlay was opened on; it counts as closed once the path changes.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isOpen = openPath === pathname;

  const open = useCallback(() => setOpenPath(pathname), [pathname]);
  const close = useCallback(() => setOpenPath(null), []);
  const toggle = useCallback(
    () => setOpenPath((current) => (current === pathname ? null : pathname)),
    [pathname],
  );

  useEffect(() => {
    if (!isOpen) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);

  return { isOpen, open, close, toggle };
}
