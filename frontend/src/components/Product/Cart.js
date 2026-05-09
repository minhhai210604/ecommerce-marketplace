import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    increaseQty,
    decreaseQty,
    removeItem,
} from "../../redux/cartSlice";

function Cart() {
    const [data, setData] = useState([]);

    const cartItem = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    useEffect(() => {
        if (Object.keys(cartItem).length === 0) {
            setData([]);
            return;
        }

        axios
            .post(
                "http://localhost/laravel8/laravel8/public/api/product/cart",
                cartItem
            )
            .then((res) => {
                setData(res.data.data || []);
            })
            .catch((err) => {
                console.log(err);
            });
    }, [cartItem]);

    // subtotal
    const subTotal = useMemo(() => {
        return data.reduce((total, item) => {
            return total + item.price * item.qty;
        }, 0);
    }, [data]);

    const ecoTax = 2;
    const total = subTotal + ecoTax;

    return (
        <div>
            <section id="cart_items">
                <div className="container">
                    <div className="breadcrumbs">
                        <ol className="breadcrumb">
                            <li>
                                <a href="/">Home</a>
                            </li>
                            <li className="active">Shopping Cart</li>
                        </ol>
                    </div>

                    <div className="table-responsive cart_info">
                        <table className="table table-condensed">
                            <thead>
                                <tr className="cart_menu">
                                    <td className="image">Item</td>
                                    <td className="description"></td>
                                    <td className="price">Price</td>
                                    <td className="quantity">Quantity</td>
                                    <td className="total">Total</td>
                                    <td></td>
                                </tr>
                            </thead>

                            <tbody>
                                {data.length > 0 ? (
                                    data.map((value) => {
                                        let imageList = [];

                                        try {
                                            imageList = JSON.parse(value.image);
                                        } catch (e) {
                                            console.log("Lỗi ảnh:", e);
                                        }

                                        const image =
                                            imageList.length > 0
                                                ? imageList[0]
                                                : "";

                                        const subTotalItem =
                                            value.price * value.qty;

                                        return (
                                            <tr key={value.id}>
                                                <td className="cart_product">
                                                    <a href="#">
                                                        <img
                                                            src={`http://localhost/laravel8/laravel8/public/upload/product/${value.id_user}/${image}`}
                                                            alt=""
                                                            style={{
                                                                width: "100px",
                                                                height: "100px",
                                                                objectFit: "cover",
                                                            }} />
                                                    </a>
                                                </td>

                                                <td className="cart_description">
                                                    <h4>
                                                        <a href="#">
                                                            {value.name}
                                                        </a>
                                                    </h4>

                                                    <p>
                                                        Web ID: {value.web_id}
                                                    </p>
                                                </td>

                                                <td className="cart_price">
                                                    <p>${value.price}</p>
                                                </td>

                                                <td className="cart_quantity">
                                                    <div className="cart_quantity_button">
                                                        <button
                                                            className="cart_quantity_up"
                                                            onClick={() =>
                                                                dispatch(
                                                                    increaseQty(
                                                                        value.id
                                                                    )
                                                                )
                                                            }
                                                            style={{
                                                                cursor: "pointer",
                                                                border: "none",
                                                            }}>
                                                            +
                                                        </button>
                                                        <input
                                                            className="cart_quantity_input"
                                                            type="text"
                                                            readOnly
                                                            value={value.qty}
                                                            autoComplete="off"
                                                            size={2}
                                                        />
                                                        <button
                                                            className="cart_quantity_down"
                                                            onClick={() =>
                                                                dispatch(
                                                                    decreaseQty(
                                                                        value.id
                                                                    )
                                                                )
                                                            }
                                                            style={{
                                                                cursor: "pointer",
                                                                border: "none",
                                                            }}>
                                                            -
                                                        </button>
                                                    </div>
                                                </td>

                                                <td className="cart_total">
                                                    <p className="cart_total_price">
                                                        ${subTotalItem}
                                                    </p>
                                                </td>

                                                <td className="cart_delete">
                                                    <button
                                                        className="cart_quantity_delete"
                                                        onClick={() =>
                                                            dispatch(
                                                                removeItem(
                                                                    value.id
                                                                )
                                                            )
                                                        }
                                                        style={{
                                                            cursor: "pointer",
                                                            border: "none",
                                                            background: "none",
                                                        }}>
                                                        <i className="fa fa-times" />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            style={{
                                                textAlign: "center",
                                                padding: "30px",
                                            }}>
                                            Cart is empty
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section id="do_action">
                <div className="container">
                    <div className="row">
                        <div className="col-sm-6"></div>

                        <div className="col-sm-6">
                            <div className="total_area">
                                <ul>
                                    <li>
                                        Cart Sub Total
                                        <span>${subTotal}</span>
                                    </li>

                                    <li>
                                        Eco Tax
                                        <span>${ecoTax}</span>
                                    </li>

                                    <li>
                                        Shipping Cost
                                        <span>Free</span>
                                    </li>

                                    <li>
                                        Total
                                        <span>${total}</span>
                                    </li>
                                </ul>

                                <a
                                    className="btn btn-default check_out"
                                    href="#"
                                >
                                    Check Out
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Cart;