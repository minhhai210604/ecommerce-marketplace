import axios from "axios";
import { useEffect, useState } from "react";

function ListComment(props) {
    const data = props.dataCM || [];

    const handleReplyComment = (e, id) => {
        e.preventDefault();
        props.handleReply(id);
    }
    return (
        <div className="response-area">
            <h2>3 RESPONSES</h2>
            <ul className="media-list">
                {data.map((value, key) => {
                    if (value.id_comment == 0) {
                        return (
                            <li className="media" key={key}>
                                <a className="pull-left" href="#">
                                    <img className="media-object" src={"http://localhost/laravel8/laravel8/public/upload/user/avatar/" + value.image_user} style={{ width: "80px", height: "80px" }} />
                                </a>
                                <div className="media-body">
                                    <ul className="sinlge-post-meta">
                                        <li><i className="fa fa-user" />{value.name_user}</li>
                                        <li><i className="fa fa-clock-o" /> 1:33 pm</li>
                                        <li><i className="fa fa-calendar" /> DEC 5, 2013</li>
                                    </ul>
                                    <p>{value.comment}</p>
                                    <a className="btn btn-primary" href="#cmt" onClick={(e) => { handleReplyComment(e, value.id) }}><i className="fa fa-reply"/>Replay</a>
                                </div>
                                {data.map((child, childkey) => {
                                    if (child.id_comment == value.id) {
                                        return (
                                            <div className="media second-media" key={childkey}>
                                                <a className="pull-left" href="#">
                                                    <img className="media-object" src={"http://localhost/laravel8/laravel8/public/upload/user/avatar/" + child.image_user} style={{ width: "80px", height: "80px" }} />

                                                </a>
                                                <div className="media-body">
                                                    <ul className="sinlge-post-meta">
                                                        <li><i className="fa fa-user" />{child.name_user}</li>
                                                        <li><i className="fa fa-clock-o" /> 1:33 pm</li>
                                                        <li><i className="fa fa-calendar" /> DEC 5, 2013</li>
                                                    </ul>
                                                    <p>{child.comment}</p>
                                                    <a className="btn btn-primary" href onClick={(e) => handleReplyComment(e, value.id)}><i className="fa fa-reply" />Replay</a>
                                                </div>
                                            </div>
                                        );
                                    }
                                })}
                            </li>
                        );
                    }
                })}
            </ul>
        </div>
    );
}
export default ListComment;