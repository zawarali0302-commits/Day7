import React from 'react'

const Card = ({ user, description }) => {
    return (
        <div className='flex p-4'>
            <h1>{description ?? "in case of null"}</h1>
            <div className='flex border border-gray-200 p-4 rounded-4xl shadow-2xl gap-4'>
                <div className=' relative'>
                    <img className='rounded-full' src={user.image} alt="" />
                    <div className={`bg-blue-500 rounded-full w-1/3 h-1/3 absolute bottom-0 right-0 border-3 border-white ${user.verified} `}></div>
                </div>
                <div className='flex flex-col justify-center px-6 gap-4'>
                    <div className='text-4xl font-bold'>{user.name}</div>
                    <div className='text-gray-500'>{user.title?.toUpperCase() ?? "Employee"}</div>
                </div>
            </div>
        </div>
    ) // ?? is called null coalescing operator, if the title is missing it will replace it by Employee in this case
    // ?. is optional channing operator, in this case if title is missing it will remove title line instead of giving error.
}
export default Card

