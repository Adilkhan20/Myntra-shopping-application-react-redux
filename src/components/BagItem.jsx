import React from "react";
import { useSelector } from "react-redux";
import bagSlice from "../store/Bag";

const BagItem = () => {
  const bagItemsIds = useSelector((state) => state.bagSlice);
  const items = useSelector((state) => state.items);
  const finalItem = items.filter((item) => {
    if (!Array.isArray(bagItemsIds)) return false;
    const itemIndex = bagItemsIds.indexOf(item.id);
    return itemIndex >= 0;
  });
  const CONVENIENCE_FEES = 99;
  let totalItem = bagItemsIds.length;
  let totalMRP = 0;
  let totalDiscount = 0;

  finalItem.forEach((bagItem) => {
    totalMRP += bagItem.original_price;
    totalDiscount += bagItem.original_price - bagItem.current_price;
  });

  let finalPayment = totalMRP - totalDiscount + CONVENIENCE_FEES;

  return (
    <div className="bag-summary">
      <div class="bag-details-container">
        <div class="price-header">PRICE DETAILS ({totalItem} Items) </div>
        <div class="price-item">
          <span class="price-item-tag">Total MRP</span>
          <span class="price-item-value">₹{totalMRP}</span>
        </div>
        <div class="price-item">
          <span class="price-item-tag">Discount on MRP</span>
          <span class="price-item-value priceDetail-base-discount">
            -₹{totalDiscount}
          </span>
        </div>
        <div class="price-item">
          <span class="price-item-tag">Convenience Fee</span>
          <span class="price-item-value">₹99</span>
        </div>
        <hr />
        <div class="price-footer">
          <span class="price-item-tag">Total Amount</span>
          <span class="price-item-value">₹{finalPayment}</span>
        </div>
      </div>
      <button class="btn-place-order">
        <div class="css-xjhrni">PLACE ORDER</div>
      </button>
    </div>
  );
};

export default BagItem;

// import React from "react";
// import { useSelector } from "react-redux";
// import bagSlice from "../store/Bag";

// const BagItem = () => {
//   const bagItemsIds = useSelector((state) => state.bagSlice);
//   const items = useSelector((state) => state.items);

//   // Safe filter (check if bagItemsIds is array)
//   const finalItem = items.filter((item) => {
//     if (!Array.isArray(bagItemsIds)) return false;
//     const itemIndex = bagItemsIds.indexOf(item.id);
//     return itemIndex >= 0;
//   });

//   const CONVENIENCE_FEES = 99;
//   let totalItem = finalItem.length; // ✅ ab yahan bagItemsIds.length nahi le rahe
//   let totalMRP = 0;
//   let totalDiscount = 0;

//   finalItem.forEach((bagItem) => {
//     totalMRP += bagItem.original_price;
//     totalDiscount += bagItem.original_price - bagItem.current_price;
//   });

//   let finalPayment = totalMRP - totalDiscount + CONVENIENCE_FEES;

//   return (
//     <div className="bag-summary">
//       <div className="bag-details-container">
//         <div className="price-header">PRICE DETAILS ({totalItem} Items) </div>
//         <div className="price-item">
//           <span className="price-item-tag">Total MRP</span>
//           <span className="price-item-value">₹{totalMRP}</span>
//         </div>
//         <div className="price-item">
//           <span className="price-item-tag">Discount on MRP</span>
//           <span className="price-item-value priceDetail-base-discount">
//             -₹{totalDiscount}
//           </span>
//         </div>
//         <div className="price-item">
//           <span className="price-item-tag">Convenience Fee</span>
//           <span className="price-item-value">₹99</span>
//         </div>
//         <hr />
//         <div className="price-footer">
//           <span className="price-item-tag">Total Amount</span>
//           <span className="price-item-value">₹{finalPayment}</span>
//         </div>
//       </div>
//       <button className="btn-place-order">
//         <div className="css-xjhrni">PLACE ORDER</div>
//       </button>
//     </div>
//   );
// };

// export default BagItem;
