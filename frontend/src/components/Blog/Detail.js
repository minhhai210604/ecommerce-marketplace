import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import he from "he";
import Comment from "./Comment"
import Rate from "./Rate";
import ListComment from "./ListComment";

function Detail() {
    let params = useParams();
    console.log(params);
    const [data, setData] = useState('');
    useEffect(() => {
        axios.get("http://localhost/laravel8/laravel8/public/api/blog/detail/" + params.id)
            .then(response => {
                setData(response.data.data)
                console.log(response.data.data)
            })
            .catch(function (error) {
                console.log(error);
            })
    }, [])

    function fetchData() {
        if (Object.keys(data).length > 0) {
            return (
                <div className="blog-post-area">
                    <h2 className="title text-center">Latest From our Blog</h2>
                    <div className="single-blog-post">
                        <h3>{data.title}</h3>
                        <div className="post-meta">
                            <ul>
                                <li><i className="fa fa-user" /> Mac Doe</li>
                                <li><i className="fa fa-clock-o" /> 1:33 pm</li>
                                <li><i className="fa fa-calendar" /> DEC 5, 2013</li>
                            </ul>
                            {/* <span>
									<i class="fa fa-star"></i>
									<i class="fa fa-star"></i>
									<i class="fa fa-star"></i>
									<i class="fa fa-star"></i>
									<i class="fa fa-star-half-o"></i>
								</span> */}
                        </div>
                        <a href>
                            <img src="images/blog/blog-one.jpg" alt="" />
                        </a>
                        <p dangerouslySetInnerHTML={{__html: he.decode(data.content)}}></p>
                        <div className="pager-area">
                            <ul className="pager pull-right">
                                <li><a href="#">Pre</a></li>
                                <li><a href="#">Next</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            );
        }
    }

    return (
        <>
            <div className="col-sm-9">
                {fetchData()}
                <Rate/>
                {/* <ListComment/> */}
                <Comment/>
            </div>
        </>
    );
}
export default Detail;