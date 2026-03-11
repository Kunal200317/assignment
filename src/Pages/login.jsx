import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export const Login = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (email === 'test@gmail.com' && password === '12345') {
            navigate('/profile')
        } else {
            alert('Invalid Email or Password')
        }
    }

    return (
        <div className="h-screen  flex flex-col justify-end px-4 pb-6 font-sans overflow-hidden">
            <div className="bg-gray-50 w-full max-w-md mx-auto h-full px-6 pb-10 flex flex-col pt-10">
                <h1 className="text-3xl font-bold text-[#1D2226] mb-3 leading-tight">
                    Signin to your<br />PopX account
                </h1>
                <p className="text-lg text-[#6A737D] mb-8">
                    Lorem ipsum dolor sit amet,<br />
                    consectetur adipiscing elit,
                </p>

                <form className="space-y-6" onSubmit={handleSubmit}>
                   
                    <div className="relative border border-[#CBCBCB] rounded-md px-3 py-3">
                        <label className="absolute -top-3 left-3 bg-white px-1 text-[#6C25FF] text-sm font-medium">
                            Email Address
                        </label>
                        <input
                            type="email"
                            placeholder="Enter email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full outline-none text-[#1D2226] placeholder-[#CBCBCB] text-sm"
                        />
                    </div>

                   
                    <div className="relative border border-[#CBCBCB] rounded-md px-3 py-3">
                        <label className="absolute -top-3 left-3 bg-white px-1 text-[#6C25FF] text-sm font-medium">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full outline-none text-[#1D2226] placeholder-[#CBCBCB] text-sm"
                        />
                    </div>

                    <button className="w-full cursor-pointer bg-[#6C25FF] text-white py-3.5 rounded-md font-semibold text-base transition-opacity hover:opacity-90 active:scale-[0.98]">
                        Login
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-[#1D2226] text-sm">
                        Don't have an account? <Link to="/signup" className="text-[#6C25FF] font-bold">Signup</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login
