import { type BaseApiProps, baseApi } from '~/shared/api';

export function useApi() {
  function request<T extends Record<string, unknown>>(props: BaseApiProps) {
    return baseApi<T>(props);
  }

  return {
    request,
  };
}
