import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { signup } from '../features/blog/blogSlice';

const Signup = () => {

    const [input, setInput] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setInput({ ...input, [e.target.id]: e.target.value })
    }

    const dispatch = useDispatch();

    const handleSignup = (e) => {
        e.preventDefault();
        if (input.name === "") {
            toast.error("Name is required");
            return
        }
        if (input.email === "") {
            toast.error("Email is required");
            return
        }
        if (input.password === "") {
            toast.error("Password is required");
            return
        }
        
       dispatch(signup(input));
       toast.success("Signup successful");

    }

    return (

        <div className='dark:bg-gray-900 min-h-screen pt-20'>
            <div className='container mx-auto p-4 '>
                <h1 className='text-2xl font-bold text-white mb-4 text-center'>Sign up</h1>

                <form className="max-w-sm mx-auto" onSubmit={handleSignup} noValidate>
                    <div className="mb-5">
                        <label for="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your name</label>
                        <input type="text" id="name" value={input.name} onChange={handleChange} class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Your name" required />
                    </div>
                    <div className="mb-5">
                        <label for="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
                        <input type="email" id="email" value={input.email} onChange={handleChange} class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@flowbite.com" required />
                    </div>
                    <div className="mb-5">
                        <label for="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your password</label>
                        <input type="password" id="password" value={input.password} onChange={handleChange} class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
                    </div>
                    <Link to={'/login'} className='text-white block mb-3'>Already have an Account ? </Link>

                    <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Sign up</button>
                </form>

            </div>
        </div>
    )
}

export default Signup