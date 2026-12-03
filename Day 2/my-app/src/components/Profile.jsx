import { useContext } from "react";
import UserContext from "./UserContext";
function Profile() {
    const username = useContext(UserContext)
    return (
        <>
        <h2>Hello {username}</h2>
        </>
    );
}
export default Profile;