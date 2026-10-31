import { useOrders as useOrdersContext } from "../context/OrderContext";

const useOrders = () => {
  return useOrdersContext();
};

export default useOrders;