import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProduct as deleteProductApi } from "@/services/apiProducts";
import { toast } from "sonner";
export default function useDeleteProduct() {
  const queryclient = useQueryClient();
  const {
    mutate: deleteProduct,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["products", "delete"],
    mutationFn: ({ productId }) => deleteProductApi(productId),
    onSuccess: () => {
      queryclient.invalidateQueries({
        queryKey: ["products"],
      });
      toast.success("Product deleted successfully");
    },
    onError: (error) => {
      console.error(error);
    },
  });
  return { deleteProduct, isPending, isError };
}
