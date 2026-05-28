import { useSelector } from "react-redux";

export default function useAppSelector(selector) {
  return useSelector(selector);
}

