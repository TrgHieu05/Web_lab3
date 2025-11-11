import { useState } from 'react'

export default function Login() {

    const [userInfo, setUserInfo] = useState({
        username: '',
        password: ''
    })
    
    const handleChange = (e) => {
        setUserInfo({...userInfo, [e.target.name]: e.target.value})
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(userInfo)
    }
    return (
        <form className="login-form" onSubmit={handleSubmit}>
            <h1 className="form-title">Login</h1>

            <div className="form-field">
                <label htmlFor="username">Username</label>
                <input id="username" className="input" type="text" placeholder="Enter username" value={userInfo.username} onChange={handleChange} name="username" />
                <p className="preview-text">Username: {userInfo.username}</p>
            </div>

            <div className="form-field">
                <label htmlFor="password">Password</label>
                <input id="password" className="input" type="password" placeholder="Enter password" value={userInfo.password} onChange={handleChange} name="password" />
                <p className="preview-text">Password: {userInfo.password}</p>
            </div>

            <button className="btn btn-primary" type="submit">Login</button>
        </form>
    )
}