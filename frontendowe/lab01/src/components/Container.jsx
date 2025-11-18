import React, { useReducer } from 'react';
import useData from "../data/useData";
import useDispatch from "../data/useDispatch";
import AppReducer from "../data/AppReducer";

function Container({ element: Element, data }) {
  const contextItems = useData();
  const contextDispatch = useDispatch();
  const [items, dispatch] = contextItems && contextDispatch
    ? [contextItems, contextDispatch]
    : useReducer(AppReducer, data);

  return (
    <div className="container d-flex flex-wrap">
      {items.map(item => (
        <Element
          key={item.id}
          {...item}
          dispatch={dispatch}
        />
      ))}
    </div>
  );
}

export default Container;
