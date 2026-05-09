import axios from "axios";
import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
// import { useContext } from "react";
// import CartContext from "../Context/CartContext";
import { useDispatch } from "react-redux";
import { addCart } from "../../redux/cartSlice";


function ProductDetail() {
    const params = useParams();
    const [data, setData] = useState(null);
    const [imageMain, setImageMain] = useState("");

    const carouselRef = useRef(null);

    // const { updateCartCount } = useContext(CartContext);
    const dispatch=useDispatch();


    useEffect(() => {
        axios.get("http://localhost/laravel8/laravel8/public/api/product/detail/" + params.id)
            .then(response => {
                if (response.data) {
                    setData(response.data.data);
                }
            })
            .catch(errors => console.log(errors));
    }, [params.id]);

    const responsive = {
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 3,
            slidesToSlide: 1
        }
    };
    // function addToCart(productId, qty) {
    //     let cart = localStorage.getItem("cart");
    //     cart = cart ? JSON.parse(cart) : {};
    //     if (cart[productId]) {
    //         cart[productId] += qty;
    //     } else {
    //         cart[productId] = qty;
    //     }
    //     localStorage.setItem("cart", JSON.stringify(cart));
    //     updateCartCount();
    // }

    function renderProduct() {
        if (data) {
            let imageArray = [];
            try {
                if (data.image) {
                    imageArray = typeof data.image === 'string' ? JSON.parse(data.image) : data.image;
                }
            } catch (e) {
                console.error("Error:", e);
                imageArray = [];
            }

            if (!imageMain && imageArray.length > 0) {
                setImageMain(imageArray[0]);
            }

            return (
                <div className="product-details">
                    <div className="col-sm-5">
                        <div className="view-product">
                            {imageArray.length > 0 && (
                                <>
                                    <img
                                        src={`http://localhost/laravel8/laravel8/public/upload/product/${data.id_user}/${imageMain}`}
                                        alt=""
                                    />
                                    <a
                                        href={`http://localhost/laravel8/laravel8/public/upload/product/${data.id_user}/${imageMain}`}
                                        rel="prettyPhoto"
                                    >
                                        <h3>ZOOM</h3>
                                    </a>
                                </>
                            )}
                        </div>

                        <div id="similar-product" className="carousel slide" data-ride="carousel">
                            <div className="carousel-inner">
                                <div className="item active">
                                    {imageArray.length > 0 && (
                                        <Carousel
                                            ref={carouselRef}
                                            responsive={responsive}
                                            arrows={false}
                                            infinite={true}
                                            autoPlay={false}
                                            showDots={false}
                                            containerClass="carousel-container"
                                            itemClass="carousel-item-padding-40-px"
                                        >
                                            {imageArray.map((value, index) => (
                                                <div key={index} style={{ textAlign: "center" }}>
                                                    <a
                                                        href="#"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            setImageMain(value);
                                                        }}
                                                    >
                                                        <img
                                                            src={`http://localhost/laravel8/laravel8/public/upload/product/${data.id_user}/${value}`}
                                                            alt=""
                                                            style={{
                                                                width: "80px",
                                                                height: "80px",
                                                                objectFit: "cover"
                                                            }}
                                                        />
                                                    </a>
                                                </div>
                                            ))}
                                        </Carousel>
                                    )}
                                </div>
                            </div>
                            <a className="left item-control" href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    if (carouselRef.current) carouselRef.current.previous();
                                }}
                            >
                                <i className="fa fa-angle-left" />
                            </a>
                            <a className="right item-control" href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    if (carouselRef.current) carouselRef.current.next();
                                }}
                            >
                                <i className="fa fa-angle-right" />
                            </a>
                        </div>
                    </div>

                    <div className="col-sm-7">
                        <div className="product-information">
                            <img src="images/product-details/new.jpg" className="newarrival" alt="" />
                            <h2>{data["name"]}</h2>
                            <p>Web ID: {data["web_id"]}</p>
                            <span>
                                <span>${data["price"]}</span>
                                <label>Quantity:</label>
                                <input type="text" name="quantity" defaultValue={1} />
                                {/* <button type="button" className="btn btn-fefault cart"  onClick={()=>addToCart(data.id,1)}> */}
                                <button type="button" className="btn btn-fefault cart"  onClick={()=>dispatch(addCart({productId: data.id,qty: 1}))}>
                                {/* <button type="button" className="btn btn-fefault cart"  onClick={()=>dispatch({type: "ADD_CART"})}> */}
                                    <i className="fa fa-shopping-cart" />
                                    Add to cart
                                </button>
                            </span>
                            <p><b>Availability:</b> In Stock</p>
                            <p><b>Condition:</b> {data["condition"]}</p>
                            <p><b>Brand:</b> E-SHOPPER</p>
                            <a href><img src="images/product-details/share.png" className="share img-responsive" alt="" /></a>
                        </div>
                    </div>
                </div>
            );
        }
    }

    return (
        <section>
            <div className="container">
                <div className="row">
                    <div className="col-sm-9 padding-right">
                        {renderProduct()}
                        <div className="category-tab shop-details-tab">
                            <div className="col-sm-12">
                                <ul className="nav nav-tabs">
                                    <li><a href="#details" data-toggle="tab">Details</a></li>
                                    <li><a href="#companyprofile" data-toggle="tab">Company Profile</a></li>
                                    <li><a href="#tag" data-toggle="tab">Tag</a></li>
                                    <li className="active"><a href="#reviews" data-toggle="tab">Reviews (5)</a></li>
                                </ul>
                            </div>
                            <div className="tab-content">
                                <div className="tab-pane fade" id="details">
                                    <div className="col-sm-3">
                                        <div className="product-image-wrapper">
                                            <div className="single-products">
                                                <div className="productinfo text-center">
                                                    <img src="images/home/gallery1.jpg" alt="" />
                                                    <h2>$56</h2>
                                                    <p>Easy Polo Black Edition</p>
                                                    <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-3">
                                        <div className="product-image-wrapper">
                                            <div className="single-products">
                                                <div className="productinfo text-center">
                                                    <img src="images/home/gallery2.jpg" alt="" />
                                                    <h2>$56</h2>
                                                    <p>Easy Polo Black Edition</p>
                                                    <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-3">
                                        <div className="product-image-wrapper">
                                            <div className="single-products">
                                                <div className="productinfo text-center">
                                                    <img src="images/home/gallery3.jpg" alt="" />
                                                    <h2>$56</h2>
                                                    <p>Easy Polo Black Edition</p>
                                                    <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-3">
                                        <div className="product-image-wrapper">
                                            <div className="single-products">
                                                <div className="productinfo text-center">
                                                    <img src="images/home/gallery4.jpg" alt="" />
                                                    <h2>$56</h2>
                                                    <p>Easy Polo Black Edition</p>
                                                    <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="tab-pane fade" id="companyprofile">
                                    <div className="col-sm-3">
                                        <div className="product-image-wrapper">
                                            <div className="single-products">
                                                <div className="productinfo text-center">
                                                    <img src="images/home/gallery1.jpg" alt="" />
                                                    <h2>$56</h2>
                                                    <p>Easy Polo Black Edition</p>
                                                    <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-3">
                                        <div className="product-image-wrapper">
                                            <div className="single-products">
                                                <div className="productinfo text-center">
                                                    <img src="images/home/gallery3.jpg" alt="" />
                                                    <h2>$56</h2>
                                                    <p>Easy Polo Black Edition</p>
                                                    <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-3">
                                        <div className="product-image-wrapper">
                                            <div className="single-products">
                                                <div className="productinfo text-center">
                                                    <img src="images/home/gallery2.jpg" alt="" />
                                                    <h2>$56</h2>
                                                    <p>Easy Polo Black Edition</p>
                                                    <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-3">
                                        <div className="product-image-wrapper">
                                            <div className="single-products">
                                                <div className="productinfo text-center">
                                                    <img src="images/home/gallery4.jpg" alt="" />
                                                    <h2>$56</h2>
                                                    <p>Easy Polo Black Edition</p>
                                                    <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="tab-pane fade" id="tag">
                                    <div className="col-sm-3">
                                        <div className="product-image-wrapper">
                                            <div className="single-products">
                                                <div className="productinfo text-center">
                                                    <img src="images/home/gallery1.jpg" alt="" />
                                                    <h2>$56</h2>
                                                    <p>Easy Polo Black Edition</p>
                                                    <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-3">
                                        <div className="product-image-wrapper">
                                            <div className="single-products">
                                                <div className="productinfo text-center">
                                                    <img src="images/home/gallery2.jpg" alt="" />
                                                    <h2>$56</h2>
                                                    <p>Easy Polo Black Edition</p>
                                                    <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-3">
                                        <div className="product-image-wrapper">
                                            <div className="single-products">
                                                <div className="productinfo text-center">
                                                    <img src="images/home/gallery3.jpg" alt="" />
                                                    <h2>$56</h2>
                                                    <p>Easy Polo Black Edition</p>
                                                    <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-3">
                                        <div className="product-image-wrapper">
                                            <div className="single-products">
                                                <div className="productinfo text-center">
                                                    <img src="images/home/gallery4.jpg" alt="" />
                                                    <h2>$56</h2>
                                                    <p>Easy Polo Black Edition</p>
                                                    <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="tab-pane fade active in" id="reviews">
                                    <div className="col-sm-12">
                                        <ul>
                                            <li><a href><i className="fa fa-user" />EUGEN</a></li>
                                            <li><a href><i className="fa fa-clock-o" />12:41 PM</a></li>
                                            <li><a href><i className="fa fa-calendar-o" />31 DEC 2014</a></li>
                                        </ul>
                                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                                        <p><b>Write Your Review</b></p>
                                        <form action="#">
                                            <span>
                                                <input type="text" placeholder="Your Name" />
                                                <input type="email" placeholder="Email Address" />
                                            </span>
                                            <textarea defaultValue={""} />
                                            <b>Rating: </b> <img src="images/product-details/rating.png" alt="" />
                                            <button type="button" className="btn btn-default pull-right">
                                                Submit
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="recommended_items">
                            <h2 className="title text-center">recommended items</h2>
                            <div id="recommended-item-carousel" className="carousel slide" data-ride="carousel">
                                <div className="carousel-inner">
                                    <div className="item active">
                                        <div className="col-sm-4">
                                            <div className="product-image-wrapper">
                                                <div className="single-products">
                                                    <div className="productinfo text-center">
                                                        <img src="images/home/recommend1.jpg" alt="" />
                                                        <h2>$56</h2>
                                                        <p>Easy Polo Black Edition</p>
                                                        <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-sm-4">
                                            <div className="product-image-wrapper">
                                                <div className="single-products">
                                                    <div className="productinfo text-center">
                                                        <img src="images/home/recommend2.jpg" alt="" />
                                                        <h2>$56</h2>
                                                        <p>Easy Polo Black Edition</p>
                                                        <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-sm-4">
                                            <div className="product-image-wrapper">
                                                <div className="single-products">
                                                    <div className="productinfo text-center">
                                                        <img src="images/home/recommend3.jpg" alt="" />
                                                        <h2>$56</h2>
                                                        <p>Easy Polo Black Edition</p>
                                                        <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="item">
                                        <div className="col-sm-4">
                                            <div className="product-image-wrapper">
                                                <div className="single-products">
                                                    <div className="productinfo text-center">
                                                        <img src="images/home/recommend1.jpg" alt="" />
                                                        <h2>$56</h2>
                                                        <p>Easy Polo Black Edition</p>
                                                        <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-sm-4">
                                            <div className="product-image-wrapper">
                                                <div className="single-products">
                                                    <div className="productinfo text-center">
                                                        <img src="images/home/recommend2.jpg" alt="" />
                                                        <h2>$56</h2>
                                                        <p>Easy Polo Black Edition</p>
                                                        <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-sm-4">
                                            <div className="product-image-wrapper">
                                                <div className="single-products">
                                                    <div className="productinfo text-center">
                                                        <img src="images/home/recommend3.jpg" alt="" />
                                                        <h2>$56</h2>
                                                        <p>Easy Polo Black Edition</p>
                                                        <button type="button" className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <a className="left recommended-item-control" href="#recommended-item-carousel" data-slide="prev">
                                    <i className="fa fa-angle-left" />
                                </a>
                                <a className="right recommended-item-control" href="#recommended-item-carousel" data-slide="next">
                                    <i className="fa fa-angle-right" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default ProductDetail;