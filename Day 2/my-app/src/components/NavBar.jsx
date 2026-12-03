import Profile from "./Profile" 
function NavBar({username}){
    return(
        <>
        <Profile username={username}/>
        </>
    )
}
export default NavBar