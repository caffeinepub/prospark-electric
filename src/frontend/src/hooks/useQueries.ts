import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitQuote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      phone,
      email,
      serviceType,
      message,
    }: {
      name: string;
      phone: string;
      email: string;
      serviceType: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitQuote(name, phone, email, serviceType, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["submissions"] });
    },
  });
}
