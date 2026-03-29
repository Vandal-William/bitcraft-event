import type { TypedUseSelectorHook} from "react-redux";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store";

// dispatch typé
export const useAppDispatch = () => useDispatch<AppDispatch>();

// selector typé
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;