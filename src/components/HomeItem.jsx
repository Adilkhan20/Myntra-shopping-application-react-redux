import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { itemsBagAction } from "../store/Bag";
import { IoMdAddCircle } from "react-icons/io";
import { MdDelete } from "react-icons/md";

const HomeItem = ({ item }) => {
  const BagItems = useSelector((state) => state.bagSlice);
  const dispatch = useDispatch();
  const elementFound = BagItems.indexOf(item.id) >= 0;

  const AddToBag = () => {
    dispatch(itemsBagAction.addtobag(item.id));
  };

  const removeToBag = () => {
    dispatch(itemsBagAction.removetobag(item.id));
  };

  return (
    <div className="item-container">
      <img className="item-image" src={item.image} alt="item image" />
      <div className="rating">
        ${item.rating.stars} ⭐ | {item.rating.count}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
        <span className="current-price">Rs {item.current_price}</span>
        <span className="original-price">Rs {item.original_price}</span>
        <span className="discount">(${item.discount_percentage}% OFF)</span>
      </div>
      {!elementFound ? (
        <button className="btn-add-bag" onClick={AddToBag}>
          Add <IoMdAddCircle />
        </button>
      ) : (
        <button
          type="button"
          class="btn btn-danger btn-add-bag"
          onClick={removeToBag}
        >
          remove <MdDelete />
        </button>
      )}
    </div>
  );
};

export default HomeItem;
