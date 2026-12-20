import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Interceptor HTTP que adjunta el token JWT a las peticiones HttpClient
 * (RF-INF-16). Las peticiones GraphQL usan el auth link del graphql.module.
 */
export const AuthHttpInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('aiquip_token');
  if (token) {
    const authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
    return next(authReq);
  }
  return next(req);
};
