import { stringify } from 'postcss';
import React, { use, useEffect } from 'react'
import { useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef();
    const passwordRef = useRef();
    const [form, setform] = useState({ site: '', username: '', password: '' })
    const [passwordArray, setPasswordArray] = useState([])

    useEffect(() => {
        let passwords = localStorage.getItem("password");
        let passwordArray;
        if (passwords) {
            setPasswordArray(passwordArray = JSON.parse(passwords))
        }
        else {
            passwordArray = [];
        }
    }, [])

    const copyText = (text) => {
        toast('Copied to Clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
        navigator.clipboard.writeText(text)
    }

    const showPassword = () => {
        passwordRef.current.type = 'text'
        if (ref.current.src.includes("Icons/eyecross.svg")) {
            ref.current.src = "Icons/eye.svg"
            passwordRef.current.type = 'password'
        } else {
            passwordRef.current.type = 'text'
            ref.current.src = "Icons/eyecross.svg"

        }

    }

    const savePassword = () => {
        setPasswordArray([...passwordArray, {...form, id:uuidv4()}])
        localStorage.setItem([...passwordArray, {...form, id:uuidv4()}])
        console.log(...passwordArray, form)
    }

    const deletePassword = (id) => {
        console.log("Deleting password with id", id)
        let c = confirm("Do you really want to delete this password ?")
        if(c)  {
            setPasswordArray(passwordArray.filter(item=>item.id!== id))
            localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item=>item.id!== id)))
        }
        
        // console.log(...passwordArray, form)
    }
    
    const editPassword = (id) => {
        console.log("Editing password with id", id)
        setform(passwordArray.filter(i=>i.id===id)[0])
        setPasswordArray(passwordArray.filter(item=>item.id!== id))
        // setPasswordArray([...passwordArray, {...form, id:uuidv4()}])
        // localStorage.setItem("passwords", JSON.stringify([...passwordArray, form]))
        // console.log(...passwordArray, form)
    }



    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }


    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            <div className="absolute top-0 z-[-2] h-screen w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
            <div className=" mycontainer">
                <h1 className='text-4xl font-bold text-center'><sp py-2 border border-whitean className='text-green-700'>&lt;</sp>
                    Pass
                    <span className='text-green-700'>OP/&gt;</span></h1>
                <p className='text-green-900 text-lg text-center'>Your own Password Manager</p>
                <div className='flex flex-col p-4 text-black gap-8 items-center'>
                    <input value={form.site} onChange={handleChange} placeholder='Enter Website URL' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name='site' />
                    <div className="flex w-full gap-8">
                        <input value={form.username} onChange={handleChange} placeholder='Enter Username' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name='username' />
                        <div className="relative">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-4 py-1' type="password" name='password' />
                            <span className='absolute right-[1px] top-[1] cursor-pointer' onClick={showPassword}>
                                <img ref={ref} className='p-1' width={35} src="Icons/eye.svg" alt="eye" />
                            </span>
                        </div>
                    </div>
                    <button onClick={savePassword} className="justify-center item py-2 border border-whites-center w-fi border-whitet flex gap-2 bg-green-500 text-black font-medium text-lg px-8 rounded-full  hover:bg-green-600 active:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" height="24" width="24" className='invert '><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zM200 344l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z" /></svg>
                        Save Password</button>

                </div>
                <div className="passwords">
                    <h2 className='font-bold text-2xl py-4 text-white'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div className='text-white'>No Passwords to show</div>}
                    {passwordArray.length != 0 && <table className="table-auto text-white w-full rounded-md overflow-hidden">
                        <thead className="bg-[#18230F] text-white p-4">
                            <tr>
                                <th className='py-2'>SITE</th>
                                <th className='py-2'>USERNAME</th>
                                <th className='py-2'>PASSWORD</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className=" bg-green-200 text-black">
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='text-center w-32 py-2 border border-white'><a href="{item.site}" target='_blank'>{item.site}</a>
                                        <div className='size-7 cursor-pointer' onClick={() => { copyText(item.site) }}>
                                            <img style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }} src="/Icons/copy.svg" alt="" />
                                        </div>
                                    </td>

                                    <td className='py-2 border border-white text-center w-32'>{item.username}
                                        <div className='size-7 cursor-pointer' onClick={() => { copyText(item.username) }}>
                                            <img style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }} src="/Icons/copy.svg" alt="" />
                                        </div>
                                    </td>
                                    <td className=' text-center w-32 py-2 border border-white'>{item.password}\<div className='size-7 cursor-pointer' onClick={() => { copyText(item.password) }}>
                                        <img style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }} src="/Icons/copy.svg" alt="" />
                                    </div>
                                    </td>
                                    <td className='w-32 py-2 border border-white text-center mx-1'>
                                        <span className="cursor-pointer " onClick={() => {editPassword(item.id)}}>
                                            <img style={{"height":"25px", "width": "25"}} src="/Icons/edit.svg" alt="" />
                                        </span>
                                        <span className='cursor-pointer mx-1' onClick={() => {deletePassword(item.id)}}>
                                            <img style={{"height":"25px", "width": "25px"}} src="/Icons/delete.svg" alt="" />
                                        </span>
                                    </td>
                                </tr>
                            })}
                        </tbody>
                    </table>}
                </div>
            </div>
        </>
    )
}


export default Manager

//lecture 130 1:48 hour completed