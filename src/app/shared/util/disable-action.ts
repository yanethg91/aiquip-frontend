import { LocalProjectStorageService } from '@shared/services/local-project-storage.service';

export function disableAction(
  cookieService: LocalProjectStorageService,
  permissions: string[],
) {
  // Aqui va lo del paquete de seguridad.
  return true;
}
