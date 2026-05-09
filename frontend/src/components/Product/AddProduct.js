import axios from "axios";
import { useEffect, useState } from "react";
import Error from "../member/Error";

function AddProduct() {
    const [category, setCategory] = useState([]);
    const [brand, setBrand] = useState([]);
    const [errors, setErrors] = useState({});
    const [images, setImages] = useState([]);
    const [inputs, setInputs] = useState({
        name: "",
        price: "",
        category: "",
        brand: "",
        company: "",
        detail: "",
        status: 1,
        sale: 0,
        image: ""
    });
    useEffect(() => {
        axios.get("http://localhost/laravel8/laravel8/public/api/category-brand")
            .then(response => {
                console.log(response);
                console.log(response.data.brand);
                console.log(response.data.category);
                if (response.data) {
                    setCategory(response.data.category);
                    setBrand(response.data.brand);
                }
            })
            .catch(error => console.log(error));
    }, [])

    function renderBrand() {
        if (brand.length > 0) {
            return (
                <select name="brand" onChange={handleInput}>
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
                <select name="category" onChange={handleInput}>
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
        setInputs(state => ({ ...state, [nameInput]: value }));
    }
    function handleImage(e) {
        const file = Array.from(e.target.files);
        console.log(file);
        setImages(file);
    }

    function handleSubmit(e) {
        e.preventDefault();
        let errorSubmit = {};
        let flag = true;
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
                console.log(file);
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
            let token = localStorage.getItem("token");
            let config = {
                headers: {
                    'Authorization': 'Bearer ' + token,
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'Accept': 'application/json'
                }
            };
            const formData = new FormData();
            formData.append("name", inputs.name);
            formData.append("price", inputs.price);
            formData.append("category", inputs.category);
            formData.append("brand", inputs.brand);
            formData.append("company", inputs.company);
            formData.append("detail", inputs.detail);
            formData.append("status", inputs.status);
            formData.append("sale", inputs.sale);

            Object.keys(images).map((item, i) => {
                formData.append("file[]", images[item])
            });

            axios.post("http://localhost/laravel8/laravel8/public/api/user/product/add",formData,config)
            .then(response=>{
                console.log(response);
                if(response.data){
                    console.log("Post thanh cong");
                }
            })
            .catch(error=>console.log(error));
            setErrors({});
        }
    }
    return (
        <div className="col-sm-4">
            <div className="signup-form">
                <h2>Create Product !</h2>
                <Error errors={errors} />
                <form encType="multipart/form-data" onSubmit={handleSubmit} >
                    <input name="name" type="text" placeholder="Name" onChange={handleInput} />
                    <input name="price" type="number" placeholder="price" onChange={handleInput} />
                    {renderCategory()}
                    {renderBrand()}
                    <select name="status" onChange={handleInput}>
                        <option value="1">new</option>
                        <option value="0">sale</option>
                    </select>
                    {checkStatus()}
                    <input name="company" type="text" placeholder="Company profile" onChange={handleInput} />
                    <input name="image" type="file" multiple onChange={handleImage} />
                    <textarea name="detail" rows={11} placeholder="Detail" onChange={handleInput} />
                    <button type="submit" className="btn btn-default">ADD</button>
                </form>
            </div>
        </div>
    );
}
export default AddProduct;