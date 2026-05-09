import { useEffect, useRef, useState } from "react";
import Error from "../member/Error";
import { useParams } from "react-router-dom";
import axios from "axios";
import ListComment from "./ListComment";

function Comment() {
    const params = useParams();
    let token = localStorage.getItem("token");
    let Auth = JSON.parse(localStorage.getItem("Auth"));
    const [inputs, setInput] = useState({
        message: ""
    });
    const [errors, setErrors] = useState({});
    const [data, setData] = useState([]);

    const [idReply,setIdReply]=useState(0);

    function handleReply(id){
        setIdReply(id);
    }
    useEffect(() => {
        axios.get("http://localhost/laravel8/laravel8/public/api/blog/detail/" + params.id)
            .then(res => {
                console.log(res.data.data.comment)
                setData(res.data.data.comment)
            })
            .catch(error => console.log(error));
    }, [])

    useEffect(() => {
        console.log(data);
    }, [data])
    function handleInput(e) {
        const input = e.target.name;
        const value = e.target.value;
        setInput(state => ({ ...state, [input]: value }));
    }
    function handlePostComment(e) {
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

        if (!(token && Auth)) {
            alert("Vui long login de binh luan");
        } else {
            if (inputs.message == "") {
                errorSubmit.message = "Vui long nhap noi dung comment";
                flag = false;
            }
            if (!flag) {
                setErrors(errorSubmit);
            } else {
                const formData = new FormData();
                formData.append('id_blog', params.id);
                formData.append('id_user', Auth.id);
                formData.append('id_comment', idReply ? idReply : 0);
                formData.append('comment', inputs.message);
                formData.append('image_user', Auth.avatar);
                formData.append('name_user', Auth.name);

                axios.post("http://localhost/laravel8/laravel8/public/api/blog/comment/" + params.id, formData, config)
                    .then(response => {
                        console.log(response);
                        if (response.data.data) {
                            setData(prevData => [response.data.data,...prevData]);
                            console.log("Post comment thanh cong");
                            setInput({message: ""});
                            setIdReply(0);
                        }
                    })
                setErrors({});
            }
        }
    }
    return (    
        <>
            <ListComment dataCM={data} handleReply={handleReply}/>
            <div className="replay-box">
                <div className="row">
                    <div className="col-sm-12">
                        <h2>Leave a replay</h2>
                        <div className="text-area">
                            <div className="blank-arrow">
                                <label>Your Name</label>
                            </div>
                            <span>*</span>
                            <textarea id="cmt" name="message" rows={11} value={inputs.message} onChange={handleInput} />
                            <Error errors={errors} />
                            <button onClick={handlePostComment} className="btn btn-primary" href>post comment</button>
                        </div>
                    </div>
                </div>  
            </div>
        </>
    );
}
export default Comment;