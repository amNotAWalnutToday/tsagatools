import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import logins from '../data/accountdata.json';

export default function Home() {
    const nav = useNavigate();
    const [user, setUser] = useState();
    const [form, setForm] = useState({username: "", password: ""});

    const autoLogin = () => {
        const isUser = localStorage.getItem("account");
        if(isUser) setUser(() => {});
        return isUser;
    }

    const login = () => {
        for(const login of logins) {
            const convertedData = JSON.stringify({name: login.name});
            if(login.name === form.username && login.pass === form.password) {
                localStorage.setItem("account", convertedData);
            }
        }
        autoLogin();
    }
    
    useEffect(() => {
        const user = autoLogin();
        if(!user) return;
        nav("/skill-calculator")
    }, [user]);
    
    return (
        <div>
            <div>
                <p>Username</p>
                <input onChange={(e) => setForm((prev) => ({...prev, username: e.target.value}))} type="text" />
            </div>
            <div>
                <p>Password</p>
                <input onChange={(e) => setForm((prev) => ({...prev, password: e.target.value}))} type="text" />
            </div>
            <button onClick={login}>Login</button>
        </div>
    )
}