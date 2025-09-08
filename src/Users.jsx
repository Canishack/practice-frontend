import { useEffect } from "react";
import { useState } from "react";
import axios from 'axios';
function Users(){
    const [users,setUser]=useState([]);
    const [loading, setLoading]=useState(true);

    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users").then((res)=>{
            setUser(res.data);
            setLoading(false);
        })
    },[]);
    if(loading) return <h3>Loading...</h3>

    const arr=users.map(u=><li key={u.id}>{u.name}&nbsp;:<b>{u.email}</b></li>)
    return(
        <ol>{arr}</ol>
    );
}
export default Users;