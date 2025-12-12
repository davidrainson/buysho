import { useContext, useEffect, useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-hot-toast";
import { backendUrl } from "../App";
const PlaceOrder = () => {
  const {
    navigate,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    products,
    delivery_fee
  } = useContext(ShopContext);


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    localStorage.setItem("deliveryInfo", JSON.stringify({
      ...formData,
      [e.target.name]: e.target.value
    }));
  };


  useEffect(() => {
    const saved = localStorage.getItem("deliveryInfo");
    if (saved) {
      setFormData(JSON.parse(saved));
    }
  }, []);

  const [method, setMethod] = useState("cod");
  const [paymentPopup, setPaymentPopup] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    pin_code: "",
    country: "",
    phone: "",
    area: "",
  });

  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    console.log(cartItems);

    try {
      let orderItems = [];
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === items)
            );
            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      if (getCartAmount() === 0) {
        toast.error("Your cart is empty. Please add at least 1 product.");
        return;
      }

      console.log(cartItems);

      let orderData = {
        address: formData,
        items: orderItems,
        totalAmount: getCartAmount() + delivery_fee,
        // customerId: "JK001",
        // customerPhone: "9876543210",
        // customerEmail: "jk@gmail.com",
      };

      switch (method) {
        //api calls for cod method
        case "cod":
          if (!token) {
            return toast.error("You are not Loged in, Please Login")
          } else {
            const res = await axios.post(
              backendUrl + "/api/order/place",
              orderData,
              { headers: { token } }
            );
            if (res.data.success) {
              setCartItems({});
              toast.success(res.data.message);
              navigate(`/order-success?order_id=${res.data.orderId}`);
            } else {
              toast.error(res.data.message);
            }
            break;
          }
        case "cashfree":
          let upiId = 'jayakumar05122000@gmail.com'
          let store = 'Buysho'
          let tr = 'ORDER_' + Date.now();
          let amount = orderData.totalAmount
          const link =
            `upi://pay?pa=${upiId}` +
            `&pn=${encodeURIComponent(store)}` +
            `&am=${amount}` +
            `&tn=${encodeURIComponent("Order " + tr)}` +
            `&cu=INR`;

          window.location.href = link;
        // try {
        //   // 1. Create Cashfree Order
        //   setLoading(true)
        //   const { data } = await axios.post(backendUrl + "/api/order/create-order", {
        //     ...orderData,
        //     customerPhone:formData.phone,
        //     customerEmail:formData.email,
        //     customerName:formData.firstName,
        //   }, { headers: { token } });
        //   setLoading(false)
        //   const sessionId = data.data.payment_session_id;

        //   // 2. Cashfree SDK
        //   const cashfree = new window.Cashfree({
        //     mode: "sandbox",
        //   });

        //   // 3. Open Payment Popup
        //   cashfree.checkout({
        //     paymentSessionId: sessionId,
        //     redirectTarget: "_self",
        //   })
        //     .then((result) => {

        //       console.log("Payment Result:", result);

        //     });
        //   // verifyPayment(data.order_id)

        // } catch (error) {
        //   console.error("Payment Error:", error);
        // }


      }
    } catch (error) {
      console.error("Order placement failed:", error);
      toast.error("Order placement failed. Please try again.");
    }
  };

  useEffect(() => {
    if (paymentPopup) {
      document.body.style.overflow = "hidden";  // disable scroll
    } else {
      document.body.style.overflow = "auto";   // enable scroll
    }
  }, [paymentPopup])


  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col justify-between sm:flex-row  gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t"
    >
      {/* ---------------left side-------------------- */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>
        <div className="flex gap-3">
          <input
            required
            onChange={handleChange}
            name="firstName"
            value={formData.firstName}
            type="text"
            placeholder="First name"
            className="border border-gray-300 rounded  py-1.5 px-3.5 w-full"
          />
          <input
            required
            onChange={handleChange}
            name="lastName"
            value={formData.lastName}
            type="text"
            placeholder="Last name"
            className="border border-gray-300 rounded  py-1.5 px-3.5 w-full"
          />
        </div>
        <input
          required
          onChange={handleChange}
          name="email"
          value={formData.email}
          type="email"
          placeholder="Email address"
          className="border border-gray-300 rounded  py-1.5 px-3.5 w-full"
        />
        <input
          required
          onChange={handleChange}
          name="street"
          value={formData.street}
          type="text"
          placeholder="Door no with Street name"
          className="border border-gray-300 rounded  py-1.5 px-3.5 w-full"
        />
        <input
          required
          onChange={handleChange}
          name="area"
          value={formData.area}
          type="text"
          placeholder="Area Name or village name"
          className="border border-gray-300 rounded  py-1.5 px-3.5 w-full"
        />
        <div className="flex gap-3">
          <input
            required
            onChange={handleChange}
            name="city"
            value={formData.city}
            type="text"
            placeholder="City"
            className="border border-gray-300 rounded  py-1.5 px-3.5 w-full"
          />
          <input
            required
            onChange={handleChange}
            name="state"
            value={formData.state}
            type="text"
            placeholder="State"
            className="border border-gray-300 rounded  py-1.5 px-3.5 w-full"
          />
        </div>
        <div className="flex gap-3">
          <input
            required
            onChange={handleChange}
            name="pin_code"
            value={formData.pin_code}
            type="number"
            placeholder="Pin Code"
            className="border border-gray-300 rounded  py-1.5 px-3.5 w-full"
          />
          <input
            required
            onChange={handleChange}
            name="country"
            value={formData.country}
            type="text"
            placeholder="Country"
            className="border border-gray-300 rounded  py-1.5 px-3.5 w-full"
          />
        </div>
        <input
          required
          onChange={handleChange}
          name="phone"
          value={formData.phone}
          type="text"
          placeholder="Phone"
          className="border border-gray-300 rounded  py-1.5 px-3.5 w-full"
        />
      </div>

      {/* -----------------Right Side --------------------- */}
      <div className="mt-8">
        <div className="mt-12 min-w-80">
          <CartTotal />
        </div>

        <div className="mt-12">
          <Title text1={"PAYMENT"} text2={"METHOD"} />
          {/* ----------payment method selection */}
          <div className="flex gap-3 flex-col lg:flex-row lg:justify-end ">
            {/* <div
              disabled
              onClick={() => { setMethod("cashfree") }}
              className="flex items-center gap-3 border border-gray-300 pb-3 p-2 px-3 cursor-pointer"
            >
              <p
                className={`min-w-3 h-3.5 border border-gray-50 rounded-full ${method === "cashfree" ? "bg-green-400" : ""
                  }`}
              ></p>
              <h1>Google Pay</h1>
            </div> */}
            <div
              onClick={() => setMethod("cod")}
              className="flex items-center gap-3 border border-gray-300 p-2 px-3 cursor-pointer"
            >
              <p
                className={`min-w-3 h-3.5 border border-gray-50 rounded-full ${method === "cod" ? "bg-green-400" : ""
                  }`}
              ></p>
              <p className="text-gray-500 text-sm font-mediummx-4">
                CASH ON DELIVERY
              </p>
            </div>
          </div>

          <div className="w-full text-end mt-8">
            <button
              type="submit"
              className="bg-black text-white py-3 px-16 text-sm cursor-pointer"
            >
              {loading ? <button disabled={getCartAmount()===0}  className="bg-black/50 text-white/50 py-3 px-16 text-sm cursor-not-allowed">PLACING ORDER...</button> : <button disabled={getCartAmount()===0} className="bg-black text-white py-3 px-16 text-sm cursor-pointer">PLACE ORDER</button>}
            </button>
          </div>
          {paymentPopup && (
            <div className="fixed inset-0 bg-black/70 z-1000 flex items-center justify-center">
              <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <h2 className="text-lg font-semibold mb-4">Under Development</h2>
                <p className="mb-6">Payment feature is coming soon!</p>
                <button
                  onClick={() => setPaymentPopup(false)}
                  className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
                >
                  OK
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;

// import React, { useContext, useEffect, useState } from "react";
// import Title from "../components/Title";
// import CartTotal from "../components/CartTotal";
// import { ShopContext } from "../context/ShopContext";
// import axios from "axios";
// import { toast } from "react-hot-toast";
// import { backendUrl } from "../App";

// const PlaceOrder = () => {
//   const {
//     navigate,
//     token,
//     cartItems,
//     setCartItems,
//     getCartAmount,
//     delivery_fee,
//     products,
//   } = useContext(ShopContext);

//   const [method, setMethod] = useState("cod");
//   const [paymentPopup, setPaymentPopup] = useState(false);

//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     street: "",
//     city: "",
//     state: "",
//     zipcode: "",
//     country: "",
//     phone: "",
//   });

//   const onChangeHandler = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const onSubmitHandler = async (e) => {
//     e.preventDefault();

//     try {
//       // Convert cartItems → orderItems
//       let orderItems = [];

//       for (const pid in cartItems) {
//         for (const size in cartItems[pid]) {
//           if (cartItems[pid][size] > 0) {
//             const info = structuredClone(
//               products.find((p) => p._id === pid)
//             );

//             if (info) {
//               info.size = size;
//               info.quantity = cartItems[pid][size];
//               orderItems.push(info);
//             }
//           }
//         }
//       }

//       const orderData = {
//         address: formData,
//         items: orderItems,
//         totalAmount: getCartAmount() + delivery_fee,
//         paymentMethod: method,
//       };

//       // --------------------------
//       // COD ORDER FLOW
//       // --------------------------
//       if (method === "cod") {
//         const res = await axios.post(
//           backendUrl + "/api/order/place",
//           orderData,
//           { headers: { token } }
//         );

//         if (res.data.success) {
//           setCartItems({});
//           toast.success(res.data.message);
//           navigate(`/order-success/${res.data.orderId}`);
//         } else {
//           toast.error(res.data.message);
//         }
//         return;
//       }

//       // --------------------------
//       // UPI ORDER FLOW
//       // --------------------------

//       if (method === "upi") {
//         // 1️⃣ First create order in backend
//         const res = await axios.post(
//           backendUrl + "/api/order/place-upi",
//           orderData,
//           { headers: { token } }
//         );

//         const orderId = res.data.orderId;

//         // 2️⃣ Create UPI URL
//         const upiId = "jayakumar05122000@oksbi";
//         const name = "Santhiya Sri David";
//         const amount = orderData.totalAmount;

//         const url = `upi://pay?pa=${upiId}&pn=${name}&am=${amount}&cu=INR&tn=ORDER_${orderId}`;

//         // 3️⃣ Open UPI app
//         window.location.href = url;

//         // 4️⃣ Show info
//         toast("Complete payment in your UPI app");


//         const res1 = await axios.post(backendUrl + "/api/order/payment-verify", orderId, { headers: { token } });

//         if (res1.data.success) {
//           // 5️⃣ Navigate → order success page (still pending)
//           setTimeout(() => {
//             setCartItems({});
//             navigate(`/order-success/${orderId}`);
//           }, 2000);
//         }



//       }
//     } catch (err) {
//       console.error(err);
//       toast.error("Order placement failed");
//     }
//   };

//   useEffect(() => {
//     document.body.style.overflow = paymentPopup ? "hidden" : "auto";
//   }, [paymentPopup]);

//   return (
//     <form
//       onSubmit={onSubmitHandler}
//       className="flex flex-col justify-between sm:flex-row  gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t"
//     >
//       {/* ------------ LEFT SIDE ------------ */}
//       <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
//         <div className="text-xl sm:text-2xl my-3">
//           <Title text1={"DELIVERY"} text2={"INFORMATION"} />
//         </div>

//         <div className="flex gap-3">
//           <input required name="firstName" value={formData.firstName} onChange={onChangeHandler}
//             type="text" placeholder="First name" className="border border-gray-300 rounded py-1.5 px-3.5 w-full" />
//           <input required name="lastName" value={formData.lastName} onChange={onChangeHandler}
//             type="text" placeholder="Last name" className="border border-gray-300 rounded py-1.5 px-3.5 w-full" />
//         </div>

//         <input required name="email" value={formData.email} onChange={onChangeHandler}
//           type="email" placeholder="Email address" className="border border-gray-300 rounded py-1.5 px-3.5 w-full" />

//         <input required name="street" value={formData.street} onChange={onChangeHandler}
//           type="text" placeholder="Street" className="border border-gray-300 rounded py-1.5 px-3.5 w-full" />

//         <div className="flex gap-3">
//           <input required name="city" value={formData.city} onChange={onChangeHandler}
//             type="text" placeholder="City" className="border border-gray-300 rounded py-1.5 px-3.5 w-full" />
//           <input required name="state" value={formData.state} onChange={onChangeHandler}
//             type="text" placeholder="State" className="border border-gray-300 rounded py-1.5 px-3.5 w-full" />
//         </div>

//         <div className="flex gap-3">
//           <input required name="zipcode" value={formData.zipcode} onChange={onChangeHandler}
//             type="number" placeholder="Zipcode" className="border border-gray-300 rounded py-1.5 px-3.5 w-full" />
//           <input required name="country" value={formData.country} onChange={onChangeHandler}
//             type="text" placeholder="Country" className="border border-gray-300 rounded py-1.5 px-3.5 w-full" />
//         </div>

//         <input required name="phone" value={formData.phone} onChange={onChangeHandler}
//           type="text" placeholder="Phone" className="border border-gray-300 rounded py-1.5 px-3.5 w-full" />
//       </div>

//       {/* ------------ RIGHT SIDE ------------ */}
//       <div className="mt-8">
//         <div className="mt-12 min-w-80">
//           <CartTotal />
//         </div>

//         <div className="mt-12">
//           <Title text1={"PAYMENT"} text2={"METHOD"} />

//           <div className="flex gap-3 flex-col lg:flex-row lg:justify-end ">
//             <div
//               onClick={() => setMethod("upi")}
//               className="flex items-center gap-3 border border-gray-300 pb-3 p-2 px-3 cursor-pointer"
//             >
//               <p className={`min-w-3 h-3.5 border rounded-full ${method === "upi" ? "bg-green-400" : ""}`}></p>
//               <h1>Google Pay / UPI</h1>
//             </div>

//             <div
//               onClick={() => setMethod("cod")}
//               className="flex items-center gap-3 border border-gray-300 p-2 px-3 cursor-pointer"
//             >
//               <p className={`min-w-3 h-3.5 border rounded-full ${method === "cod" ? "bg-green-400" : ""}`}></p>
//               <p className="text-gray-500 text-sm font-mediummx-4">
//                 CASH ON DELIVERY
//               </p>
//             </div>
//           </div>

//           <div className="w-full text-end mt-8">
//             <button type="submit" className="bg-black text-white py-3 px-16 text-sm cursor-pointer">
//               PLACE ORDER
//             </button>
//           </div>
//         </div>
//       </div>
//     </form>
//   );
// };

// export default PlaceOrder;

