import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Rating } from "react-simple-star-rating";

export default function App() {
    const [rating, setRating] = useState(0);
    let token = localStorage.getItem("token");
    let Auth = JSON.parse(localStorage.getItem("Auth"));
    const params = useParams();

    const fetchRating=()=>{
        axios.get("http://localhost/laravel8/laravel8/public/api/blog/rate/" + params.id)
        .then(response=>{
            console.log(response);
            let dataRate=response.data.data;
            if(dataRate){
                dataRate=Object.values(dataRate);
            }
            if(dataRate.length>0){
                const avegareVal=dataRate.reduce((sum,item)=>{
                    return sum+ Number(item.rate);
                },0)
                const averageAll=avegareVal/dataRate.length;
                setRating(averageAll);
            }
        })
        .catch(errors=>console.log(errors));
    }

    useEffect(()=>{
        fetchRating();
    },[params.id]);

    const handleRating = (rate) => {
        let config = {
            headers: {
                'Authorization': 'Bearer ' + token,
                'Content-Type': 'application/x-www-form-urlencoded',
                'Accept': 'application/json'
            }
        };
        if (!(token && Auth)) {
            alert("Vui long dang nhap de danh gia");
        } else {
            const formData = new FormData();
            formData.append('user_id', Auth.id);
            formData.append('blog_id', params.id);
            formData.append('rate', rate);
            console.log(Auth.id);
            console.log(params.id);
            console.log(rate);

            axios.post("http://localhost/laravel8/laravel8/public/api/blog/rate/" + params.id, formData, config)
                .then(response => {
                    console.log(response)
                    if (response.data.data) {
                        console.log("Post data thanh cong");
                        fetchRating();
                    }
                })
                .catch(errors => console.log(errors));
        }
    };
    return (
        <div>
            <Rating
                onClick={handleRating}
                initialValue={rating}
                size={20}
                allowFraction={true}
                transition
                fillColor="gold"
                emptyColor="gray"
                key={rating}
            />
        </div>
    );
}
