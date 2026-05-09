import Register from "./Register";
import Login from "./Login";

function Index() {
    return (
        <div>
            <Login/>
            <div className="col-sm-1">
                <h2 className="or">OR</h2>
            </div>
            <Register/>
        </div>
    );
}
export default Index;