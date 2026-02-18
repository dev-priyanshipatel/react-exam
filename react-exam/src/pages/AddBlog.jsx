import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { addNewBlog } from '../features/blog/blogSlice';
import toast from 'react-hot-toast';

const AddBlog = () => {

    const [input, setInput] = useState({
        title:'',
        description:'',
        image:'',
        categories:'',
        date:''
    });

    const handleChange = (e) => {
        setInput({ ...input, [e.target.id]: e.target.value })
    }

    const dispatch = useDispatch();

    const handleAddBlog = (e) => {
        if(input.title === ""){
            toast.error("Title is required");
            return
        }
        if(input.description === ""){
            toast.error("Description is required");
            return
        }
        if(input.image === ""){
            toast.error("Image URL is required");
            return
        }       
        if(input.categories === ""){                
            toast.error("Categories is required");
            return
        }    
        if(input.date === ""){         
            toast.error("Date is required");
            return
        }
        e.preventDefault();
        dispatch(addNewBlog(input));
    }

    return (
        <div className='dark:bg-gray-900 min-h-screen pt-20'>
            <div className='container mx-auto p-4 '>
                <h1 className='text-2xl font-bold text-white mb-4 text-center'>Add Blog</h1>

                <form className="max-w-sm mx-auto" onSubmit={handleAddBlog} noValidate>
                    <div className="mb-5">
                        <label for="title" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Blog Title</label>
                        <input type="text" id="title" value={input.title} onChange={handleChange} class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Blog title" required />
                    </div>
                    <div className="mb-5">
                        <label for="description" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Blog Description</label>
                        <input type="text" id="description" value={input.description} onChange={handleChange} class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Blog description" required />
                    </div>
                    <div className="mb-5">
                        <label htmlFor="image" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Image URL</label>
                        <input type="url" id="image" value={input.image} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="flowbite.com" required />
                    </div>
                    <div className="mb-5">
                        <label for="categories" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Select an option</label>
                        <select id="categories" value={input.categories} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
                            <option>Select Categories</option>
                            <option value="ai-ml">AI/ML</option>
                            <option value="data-science">Data Science</option>
                            <option value="web-development">Web Development</option>
                            <option value="ui-ux">UI/UX</option>
                        </select>
                    </div>
                    <div className="mb-5">
                        <label for="date" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Select Date</label>
                        <input type="date" id="date" value={input.date} onChange={handleChange} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
                    </div>
                   

                    <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Add Blog</button>
                </form>

            </div>
        </div>
    )
}

export default AddBlog