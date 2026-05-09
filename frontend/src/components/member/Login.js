import { Link, useNavigate } from "react-router-dom";
import Error from "./Error";
import { useState } from "react";
import axios from "axios";

function Login() {
    const navigate = useNavigate();
    const [inputs, setInputs] = useState({
        email: "",
        password: "",
        level: 0
    });
    const [errors, setErrors] = useState({});
    function handleInput(e) {
        let nameInputs = e.target.name;
        let value = e.target.value;
        setInputs(state => ({ ...state, [nameInputs]: value }));
    }
    function handleSubmit(e){
        e.preventDefault();
        let errorSubmit={};
        let flag=true;
        let checkEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        if(inputs.email==""){
            errorSubmit.email="Vui long nhap email";
            flag=false;
        }
        else if(!checkEmail.test(inputs.email)){
            errorSubmit.email="Email sai dinh dang";
            flag=false;
        }

        if(inputs.password==""){
            errorSubmit.password="Vui long nhap password";
            flag=false;
        }
        if(!flag){
            setErrors(errorSubmit);
        }else{
            const data={
                email: inputs.email,
                password: inputs.password,
                level: 0
            };
            axios.post("http://localhost/laravel8/laravel8/public/api/login",data)
            .then(response=>{
                console.log(response);
                if(response.data.errors){
                    setErrors(response.data.errors);
                }else{
                    console.log("Dang nhap thanh cong",response);
                    localStorage.setItem("token",response.data.token);
                    localStorage.setItem("Auth",JSON.stringify(response.data.Auth));
                    navigate('/member/home');
                }
            })
            .catch(function(error){
                console.log(error);
            })
        }

    }
    return (
        <div className="col-sm-4 col-sm-offset-1">
            <div className="login-form">{/*login form*/}
                <h2>Login to your account</h2>
                <Error errors={errors} />
                <form action="#" onSubmit={handleSubmit}>
                    <input name="email" type="email" placeholder="Email Address" onChange={handleInput}/>
                    <input name="password" type="password" placeholder="password" onChange={handleInput}/>
                    <span>
                        <input type="checkbox" className="checkbox" />
                        Keep me signed in
                    </span>
                    <button type="submit" className="btn btn-default">Login</button>
                </form>
            </div>{/*/login form*/}
        </div>
    );
}
export default Login;