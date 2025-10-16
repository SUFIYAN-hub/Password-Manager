import React from 'react'

const Footer = () => {
    return (
        <div>
            <div className='font-bold text-white bg-slate-800 flex justify-center items-center flex-col fixed bottom-0 w-full'>
                <p>© 2025 PASSWORD MANAGER. All rights reserved.</p>
                <p><em>Secure your world, one password at a time.</em></p>
            
            <div className='font-bold flex justify-center items-center'>
                <img className=' invert w-5 mx-2' src="/Icons/copyright.svg" alt="copyright" /> COPYRIGHT
            </div>
        </div>
        </div>
    )
}

export default Footer
