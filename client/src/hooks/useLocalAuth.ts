import { trpc } from "@/lib/trpc";
import { useCallback, useMemo } from "react";

/**
 * Hook de autenticação local (sem OAuth)
 * Usa o localAuthRouter para verificar sessão
 */
export function useLocalAuth() {
  const utils = trpc.useUtils();

  // Buscar usuário atual via localAuth.me
  const meQuery = trpc.localAuth.me.useQuery(undefined, {
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  // Mutation de logout
  const logoutMutation = trpc.localAuth.logout.useMutation({
    onSuccess: () => {
      utils.localAuth.me.setData(undefined, null);
      window.location.href = "/login";
    },
  });

  // Função de logout
  const logout = useCallback(async () => {
    try {
      await logoutMutation.mutateAsync();
    } catch (error) {
      console.error("[useLocalAuth] Erro no logout:", error);
    }
  }, [logoutMutation]);

  // Estado computado
  const state = useMemo(() => {
    const user = meQuery.data ?? null;
    const loading = meQuery.isLoading || logoutMutation.isPending;
    const isAuthenticated = Boolean(user);

    return {
      user,
      loading,
      error: meQuery.error ?? logoutMutation.error ?? null,
      isAuthenticated,
    };
  }, [
    meQuery.data,
    meQuery.error,
    meQuery.isLoading,
    logoutMutation.error,
    logoutMutation.isPending,
  ]);

  return {
    ...state,
    refresh: () => meQuery.refetch(),
    logout,
  };
}
