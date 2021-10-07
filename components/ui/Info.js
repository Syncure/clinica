import React from 'react'

const Info = ({text}) => {
    return (
        <div className="bg-gray-200 bg-opacity-30 my-12">
            <div className="flex justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="max-h-24 max-w-md my-7 text-blue-600 text-opacity-70" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
            </div>
            <div className="flex justify-center">
                <p className="text-blue-600 mb-10 text-center max-w-lg text-opacity-80">
                    {text}
                </p>
            </div>
        </div>
    )
}

export default Info
