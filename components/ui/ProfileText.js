import React from 'react'

const ProfileText = ({ nombre, cargo }) => {
    return (
        <div>
            <hr className="my-3 bg-blue-500 w-16 h-1" />

            <p className="text-lg font-bold text-gray-600">
                { nombre }
            </p>
                


            <p className="font-light">{ cargo }</p>
        </div>
    )
}

export default ProfileText
