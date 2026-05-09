import axios from "axios";
import { useEffect, useState } from "react";
import Error from "../member/Error";
import { useParams } from "react-router-dom";

function UpdateProduct() {
    const params = useParams();
    const token = localStorage.getItem("token");
    const [category, setCategory] = useState([]);
    const [brand, setBrand] = useState([]);
    const [errors, setErrors] = useState({});
    const [images, setImages] = useState([]);
    const [getImage, setImage] = useState([]);
    const [getUserID, setUserID] = useState("");
    const [avatarCheckbox, setAvatarCheckBox] = useState([]);
    const [inputs, setInputs] = useState({
        name: "",
        price: "",
        category: "",
        brand: "",
        company: "",
        detail: "",
        status: 1,
        sale: 0,
    });
    let config = {
        headers: {
            'Authorization': 'Bearer ' + token,
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'application/json'
        }
    };
    useEffect(() => {
        axios.get("http://localhost/laravel8/laravel8/public/api/category-brand")
            .then(response => {
                console.log(response);
                if (response.data) {
                    setCategory(response.data.category);
                    setBrand(response.data.brand);
                }
            })
            .catch(error => console.log(error));
    }, [])


    useEffect(() => {
        axios.get("http://localhost/laravel8/laravel8/public/api/user/product/" + params.id, config)
            .then(response => {
                const data = response.data.data;
                console.log(data)
                if (data) {
                    setInputs({
                        name: data.name,
                        price: data.price,
                        category: data.id_category,
                        brand: data.id_brand,
                        company: data.company_profile,
                        detail: data.detail,
                        status: data.status !== undefined ? data.status : (data.state !== undefined ? data.state : 1),
                        sale: data.sale,
                    })
                    setImage(data.image);
                    setUserID(data.id_user);
                }
            })
            .catch(errors => console.log(errors));
    }, [params.id])

    function renderBrand() {
        if (brand.length > 0) {
            return (
                <select name="brand" value={inputs.brand} onChange={handleInput}>
                    <option value="0">Please choose brand</option>
                    {brand.map((item, index) => (
                        <option key={index} value={item.id}>
                            {item.brand}
                        </option>
                    ))}
                </select>
            );
        }
    }
    function renderCategory() {
        if (category.length > 0) {
            return (
                <select name="category" value={inputs.category} onChange={handleInput}>
                    <option value="0">Please choose category</option>
                    {category.map((item, index) => (
                        <option key={index} value={item.id}>
                            {item.category}
                        </option>
                    ))}
                </select>
            );
        }
    }
    function checkStatus() {
        if (inputs.status === "0") {
            return (
                <input name="sale" type="text" placeholder="0" onChange={handleInput} />
            );
        }
    }
    function handleInput(e) {
        const nameInput = e.target.name;
        const value = e.target.value;
        setInputs(state => ({ ...state, [nameInput]: value }))
    }
    function handleImage(e) {
        const file = Array.from(e.target.files);
        console.log(file);
        setImages(file);
    }
    function handleCheckbox(e) {
        const value = e.target.value;
        const checked = e.target.checked;
        if (checked) {
            setAvatarCheckBox(prev => [...prev, value]);
        } else {
            setAvatarCheckBox(prev => prev.filter(item => item !== value));
        }
    }
    function handleSubmit(e) {
        e.preventDefault();
        let errorSubmit = {};
        let flag = true;

        const totalImage = (getImage.length - avatarCheckbox.length) + images.length;
        if (totalImage > 3) {
            errorSubmit.image = "Tong so anh ko duoc qua 3";
            flag = false;
        }
        if (images.length === 0) {
            errorSubmit.image = "Phai co it nhat 1 anh";
            flag = false;
        }
        if (inputs.name == "") {
            errorSubmit.name = "Vui long nhap ten san pham";
            flag = false;
        }
        if (inputs.price == "") {
            errorSubmit.price = "Vui long nhap gia san pham";
            flag = false;
        }
        if (!inputs.category) {
            errorSubmit.category = "Vui long chon category";
            flag = false;
        }
        if (!inputs.brand) {
            errorSubmit.brand = "Vui long chon brand";
            flag = false;
        }
        if (inputs.company == "") {
            errorSubmit.company = "Vui long nhap ten cong ty";
            flag = false;
        }
        
        if (images.length === 0) {
            errorSubmit.image = "Vui long chon anh san pham";
            flag = false;
        } else if (images.length > 3) {
            errorSubmit.image = "Chi duoc upload toi da 3 anh";
            flag = false;
        } else {
            const maxSize = 1024 * 1024;
            const imageTypes = ["image/jpeg", "image/png", "image/jpg"];

            images.forEach(file => {
                if (file.size > maxSize) {
                    errorSubmit.image = "Anh vuoi qua kich thuoc cho phep";
                    flag = false;
                }
                if (!imageTypes.includes(file.type)) {
                    errorSubmit.image = "Anh sai dinh dang";
                    flag = false;
                }
            });
        }

        if (inputs.detail == "") {
            errorSubmit.detail = "Vui long nhap detail";
            flag = false;
        }
        if (!flag) {
            setErrors(errorSubmit);
        } else {
            const formData = new FormData();
            formData.append("name", inputs.name);
            formData.append("price", inputs.price);
            formData.append("category", inputs.category);
            formData.append("brand", inputs.brand);
            formData.append("company", inputs.company);
            formData.append("detail", inputs.detail);
            formData.append("status", inputs.status);
            formData.append("sale", inputs.sale);
            images.forEach(file => {
                formData.append("file[]", file);
            })
            avatarCheckbox.forEach(imgName => {
                formData.append("avatarCheckBox[]", imgName);
            })
            axios.post("http://localhost/laravel8/laravel8/public/api/user/product/update/" + params.id, formData, config)
                .then(response => {
                    if (response.data) {
                        alert("Update thanh cong");
                    }
                })
                .catch(errors => console.log(errors));
        }
    }
    return (
        <div className="col-sm-4">
            <div className="signup-form">
                <h2>Update Product !</h2>
                <Error errors={errors} />
                <form encType="multipart/form-data" onSubmit={handleSubmit} >
                    <input name="name" value={inputs.name} type="text" onChange={handleInput} />
                    <input name="price" value={inputs.price} type="number" onChange={handleInput} />
                    {renderCategory()}
                    {renderBrand()}
                    <select name="status" value={inputs.status} onChange={handleInput}>
                        <option value="1">new</option>
                        <option value="0">sale</option>
                    </select>
                    {checkStatus()}
                    <input name="company" type="text" value={inputs.company} onChange={handleInput} />
                    <div className="check-images" >
                        {getImage.map((value, index) => (
                            <div key={index} style={{ textAlign: "center", display:"inline-block", marginLeft: "10px"}}>
                                <img
                                    src={`http://localhost/laravel8/laravel8/public/upload/product/${getUserID}/${value}`} 
                                    style={{ width: "60px", height: "60px" }}
                                    alt="product"
                                />
                                <input
                                    type="checkbox"
                                    value={value}
                                    onChange={handleCheckbox}
                                />
                            </div>
                        ))}
                    </div>
                    <input name="image" type="file" multiple onChange={handleImage} />
                    <textarea name="detail" value={inputs.detail} rows={11} placeholder="Detail" onChange={handleInput} />
                    <button type="submit" className="btn btn-default">Update</button>
                </form>
            </div>
        </div>
    );
}
export default UpdateProduct;