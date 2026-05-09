import { useState } from "react";
import Error from "./Error";
import axios from "axios";

function Register() {
    const [inputs, setInputs] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        avatar: "",
        level: 0
    })
    const [errors, setErrors] = useState({});
    const [getFiles, setFiles] = useState("");
    const [avatar, setAvatar] = useState("");

    function handleInput(e) {
        const nameInput = e.target.name;
        const value = e.target.value;
        setInputs(state => ({ ...state, [nameInput]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        let errorSubmit = {};
        let flag = true;
        let checkEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        if (inputs.name == "") {
            errorSubmit.name = "Vui long nhap ten";
            flag = false;
        }
        if (inputs.email == "") {
            errorSubmit.email = "Vui long nhap email";
            flag = false;
        } else if (!checkEmail.test(inputs.email)) {
            errorSubmit.email = "email sai dinh dang";
            flag = false;
        }
        if (inputs.password == "") {
            errorSubmit.password = "Vui long nhap pass word";
            flag = false;
        }
        if (inputs.phone == "") {
            errorSubmit.phone = "Vui long nhap so dien thoai";
            flag = false;
        }
        if (inputs.address == "") {
            errorSubmit.address = "Vui long nhap dia chi";
            flag = false;
        }
        if (getFiles == "") {
            errorSubmit.avatar = "Vui long chon avatar";
            flag = false;
        } else {
            let imageType = ["png", "jpg", "PNG", "JPG", "jpeg"];
            let getName = getFiles.name;
            let getSize = getFiles.size;

            let duoiFile = getName.split(".").pop();
            console.log(getName);
            if (getSize > 1024 * 1024) {
                errorSubmit.avatar = "Kich thuoc anh vuot qua kich thuoc cho phep";
                flag = false;
            }
            else if (!imageType.includes(duoiFile)) {
                errorSubmit.avatar = "dinh dang ko hop le";
                flag = false;
            }
        }
        if (!flag) {
            setErrors(errorSubmit);
        }
        else {
            const data = {
                name: inputs.name,
                email: inputs.email,
                password: inputs.password,
                phone: inputs.phone,
                address: inputs.address,
                avatar: inputs.avatar,
                level: 0
            }
            console.log(data);
            // localStorage.setItem("DataUser",JSON.stringify(data));
            axios.post("http://localhost/laravel8/laravel8/public/api/register", data)
                .then(response => {
                    console.log(response);
                    if (response.data.errors) {
                        setErrors(response.data.errors);
                    }
                    else {
                        console.log("Dang ki thanh cong")
                    }
                })
                .catch(function (error) {
                    console.log(error);
                })
            setErrors({});
            setInputs(inputs);
            console.log(inputs);
        }
    }
    // function handleFile(e) {
    //     const files = e.target.files;
    //     console.log(files);
    //     setFiles(files);
    //     setInputs(state => ({ ...state, avatar: files[0] }));
    // }

    function handleUserInputFile(e) {
        const files = e.target.files;
        console.log(files);
        let reader = new FileReader();
        reader.onload = (e) => {
            setAvatar(e.target.result);
            setFiles(files[0]);
            setInputs(state => ({ ...state, avatar: e.target.result }));
            console.log(e.target.result);
        };
        reader.readAsDataURL(files[0]);
    }

    return (
        <div className="col-sm-4">
            <div className="signup-form">
                <h2>New User Signup!</h2>
                <Error errors={errors} />
                <form encType="multipart/form-data" onSubmit={handleSubmit}>
                    <input name="name" type="text" placeholder="Name" onChange={handleInput} />
                    <input name="email" placeholder="Email" onChange={handleInput} />
                    <input name="password" type="password" placeholder="Password" onChange={handleInput} />
                    <input name="phone" type="number" placeholder="Phone" onChange={handleInput} />
                    <input name="address" type="text" placeholder="Address" onChange={handleInput} />
                    <label>Chọn file</label>
                    <input name="avatar" type="file" onChange={handleUserInputFile} />
                    <input name="level" type="text" placeholder="Level" onChange={handleInput} />
                    <button type="submit" className="btn btn-default">Signup</button>
                </form>
            </div>
        </div>
    );
}
export default Register;