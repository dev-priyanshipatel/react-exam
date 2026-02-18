
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Dashboard = () => {
   const state = useSelector((state) => state.blog);
   console.log(state);
   
  return (
   <div className=' dark:bg-gray-900 min-h-screen'>
     <div className='container mx-auto pt-20'>
        <div className='flex justify-between items-center mb-5'>
            <h2 className='text-white text-2xl font-bold'>Blogs..</h2>
            <Link to={'/add-blog'} className='text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800'>Add Blog</Link>
        </div>

    </div>
   </div>
  )
}

export default Dashboard