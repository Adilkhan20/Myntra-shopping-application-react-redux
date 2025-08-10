import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { itemsAction } from "../store/itemStore";
import FetchSlice, { itemsFetchAction } from "../store/FetchStatus";
const FetchItem = () => {
  const fetchSlice = useSelector((state) => state.FetchStatus);
  const dispatch = useDispatch();
  useEffect(() => {
    if (fetchSlice.fetchDone) return;

    const controller = new AbortController();
    const signal = controller.signal;
    dispatch(itemsFetchAction.markFetching());

    fetch("http://localhost:8080/items", { signal })
      .then((res) => res.json())
      .then(({ items }) => {
        dispatch(itemsFetchAction.markFetchingFinished());
       
        dispatch(itemsAction.addItem(items[0]));
         dispatch(itemsFetchAction.markFetchDone());
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          dispatch(itemsFetchAction.markFetchingFinished());
        }
      });

    return () => {
      controller.abort();
    };
  }, [FetchSlice]);

  return <></>;
};

export default FetchItem;
