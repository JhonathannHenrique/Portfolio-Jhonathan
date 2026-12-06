import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// false no HTML pré-renderizado e na hidratação; true assim que a página
// já está rodando no navegador. Evita diferença entre servidor e navegador.
export default function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
