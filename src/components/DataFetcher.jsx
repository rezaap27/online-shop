import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPosts, selectItemsStatus } from "../redux/features/allItemsSlice";

export default function DataFetcher() {
  const dispatch = useDispatch();
  const status = useSelector(selectItemsStatus);
  const hasFetched = useRef(false);

  useEffect(() => {
    // Fetch only once when app starts
    if (!hasFetched.current && (status === "idle" || status === "failed")) {
      hasFetched.current = true;
      dispatch(getPosts());
    }
  }, [dispatch, status]);

  return null;
}