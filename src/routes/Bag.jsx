import React from "react";
import BagItem from "../components/bagItem";
import BagItemContainer from "../components/BagItemContainer";
import { useSelector } from "react-redux";
const Bag = () => {
  const bagItem = useSelector((state) => state.bagSlice);
  const items = useSelector((state) => state.items);
  const finalItem = items.filter((item) => {
    const itemIndex = bagItem.indexOf(item.id);
    return itemIndex >= 0;
  });
  return (
    <main>
      <div className="bag-page">
        <div className="bag-items-container">
          {finalItem.map((item) => (
            <BagItemContainer item={item} />
          ))}
        </div>
        <BagItem />
      </div>
    </main>
  );
};

export default Bag;
