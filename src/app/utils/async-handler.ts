import { signal } from '@angular/core';

export function useAsync() {
  // Equivalente al ref(false) de Vue
  const isLoading = signal<boolean>(false);

  /**
   * Ejecuta una promesa y gestiona automáticamente el estado 'isLoading'.
   */
  async function run<T>(promise: Promise<T>): Promise<T> {
    isLoading.set(true); // Cambiamos el estado a cargando
    try {
      return await promise;
    } finally {
      isLoading.set(false); // Finalizamos la carga (éxito o error)
    }
  }

  // Retornamos el Signal (para leer) y la función (para ejecutar)
  return { isLoading, run };
}