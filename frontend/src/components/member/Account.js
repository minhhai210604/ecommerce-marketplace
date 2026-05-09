import axios from "axios";
import {useEffect, useState } from "react";
import Error from "./Error";

function Account() {
    const [errors, setErrors] = useState({});
    const [getFiles, setFiles] = useState("");
    const [avatar, setAvatar] = useState("");
    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        avatar: "",
    })

    let token = localStorage.getItem("token");
    let userData = localStorage.getItem("Auth");
    userData = JSON.parse(userData);
    useEffect(() => {
        if (userData) {
            console.log(userData);
            // userData=userData.user;
            setUser({
                name: userData.name,
                email: userData.email,
                password: userData.password,
                phone: userData.phone,
                address: userData.address,
                avatar: userData.avatar
            })
        }
    }, [])

    function handleInput(e) {
        const getName = e.target.name;
        const value = e.target.value;
        setUser(state => ({ ...state, [getName]: value }));
    }
    function handleUserInputFile(e) {
        const files = e.target.files;
        console.log(files);
        let reader = new FileReader();
        reader.onload = (e) => {
            setAvatar(e.target.result);
            setFiles(files[0]);
            setUser(state => ({ ...state, avatar: e.target.result }));
            console.log(e.target.result);
        };
        reader.readAsDataURL(files[0]);
    }
    function handleSubmit(e) {
        e.preventDefault();
        let errorSubmit = {};
        let flag = true;
        let config = {
            headers: {
                'Authorization': 'Bearer ' + token,
                'Content-Type': 'application/x-www-form-urlencoded',
                'Accept': 'application/json'
            }
        };
        if (user.name == "") {
            errorSubmit.name = "Khong duoc bo trong";
            flag = false;
        }
        if (user.phone == "") {
            errorSubmit.phone = "Khong duoc bo trong";
            flag = false;
        }
        if (user.address == "") {
            errorSubmit.address = "Khong duoc bo trong";
            flag = false;
        }
        if (getFiles == "") {
            errorSubmit.avatar = "Khong duoc bo trong";
            flag = false;
        } else {
            let imageType = ["png", "jpg", "PNG", "JPG", "jpeg"];
            let getName = getFiles.name;
            let getSize = getFiles.size;
            let duoiFile = getName.split(".").pop();
            if (getSize > 1024 * 1024) {
                errorSubmit.avatar = "Kich thuoc khong hop the";
                flag = false;
            } else if (!imageType.includes(duoiFile)) {
                errorSubmit.avatar = "Dinh dang khong hop le";
                flag = false;
            }
        }
        if (!flag) {
            setErrors(errorSubmit);
        } else {
            const data = {
                name: user.name,
                email: user.email,
                password: user.password ? user.password : "",
                phone: user.phone,
                address: user.address,
                avatar: user.avatar,
            }
            console.log(data);
            axios.post("http://localhost/laravel8/laravel8/public/api/user/update/" + userData.id, data, config)
                .then(response => {
                    console.log(response);
                    if (response.data.errors) {
                        setErrors(response.data.errors);
                    } else {
                        console.log("Cap nhat thanh cong");
                        localStorage.setItem("token",response.data.token);
                        localStorage.setItem("Auth",JSON.stringify(response.data.Auth));
                    }
                })
                .catch(error => console.log(error));
            setErrors({});
            setUser(user);
            console.log(user);
        }
    }
    return (
        <div className="container">
            <div className="row">
                <div className="col-sm-9">
                    <div className="blog-post-area">
                        <h2 className="title text-center">Update user</h2>
                        <div className="signup-form">
                            <Error errors={errors} />
                            <form encType="multipart/form-data" onSubmit={handleSubmit}>
                                <input name="name" type="text" value={user["name"]} onChange={handleInput} />
                                <input name="email" value={user["email"]} readOnly />
                                <input name="password" type="password" onChange={handleInput} />
                                <input name="phone" type="number" value={user["phone"]} onChange={handleInput} />
                                <input name="address" type="text" value={user["address"]} onChange={handleInput} />
                                <input name="avatar" type="file" onChange={handleUserInputFile} />
                                <button type="submit" className="btn btn-default">Signup</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Account;