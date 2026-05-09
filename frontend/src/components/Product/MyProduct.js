import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
function MyProduct() {
    const token = localStorage.getItem("token");
    const [data, setData] = useState([]);
    let config = {
        headers: {
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'application/json'
        }
    }
    useEffect(() => {
        axios.get("http://localhost/laravel8/laravel8/public/api/user/my-product", config)
            .then(response => {
                console.log(response.data.data);
                setData(Object.values(response.data.data));
            })
            .catch(errors => console.log(errors));
    }, [])

    function fecthData() {
        if (data.length > 0) {
            return (
                <tbody>
                    {data.map((value, key) => {
                        const images=JSON.parse(value.image);
                        return (
                            <tr key={key}>
                                <td className="cart_product">
                                    <a href>
                                        <img
                                            src={"http://localhost/laravel8/laravel8/public/upload/product/" + value.id_user +"/"+images[0]} style={{height: "60px", width: "60px"}}
                                        />
                                    </a>
                                </td>
                                <td className="cart_description">
                                    <h4><a href>{value["name"]}</a></h4>
                                </td>
                                <td className="cart_price">
                                    <p>{value["price"]}</p>
                                </td>
                                <td className="cart_total">
                                    <Link to={"/member/account/product/update/"+value.id}>edit</Link>
                                    <a onClick={()=>handleDelete(value.id)} style={{cursor: "pointer"}}>delete</a>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            );
        }
    }
    function handleDelete(id){
        axios.get("http://localhost/laravel8/laravel8/public/api/user/product/delete/"+ id,config)
        .then(response=>{
            if(response.data.data){
                setData(Object.values(response.data.data));
                alert("Xoa san pham thanh cong");
            }
        })
        .catch(errors=>console.log(errors));
    }
    return (
        <div className="col-sm-9">
            <div className="table-responsive cart_info">
                <table className="table table-condensed">
                    <thead>
                        <tr className="cart_menu">
                            <td className="image">image</td>
                            <td className="description">name</td>
                            <td className="price">price</td>
                            <td className="total">action</td>
                        </tr>
                    </thead>
                    {fecthData()}
                </table>
                <Link to={"/member/account/product/add"}>Add new</Link>
            </div>
        </div>
    );
}
export default MyProduct;