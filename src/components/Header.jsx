import React from 'react'
import { MdKeyboardArrowDown } from "react-icons/md";
import { useState } from 'react'
import { IoSearch } from "react-icons/io5";
import { BiSolidOffer } from "react-icons/bi";
import { MdOutlineShoppingCart } from "react-icons/md";
import { MdAssignmentInd } from "react-icons/md";


export default function Header() {
    const[toggle, setToggle] = useState(false);

    const showSideMenu = () => {
        setToggle(true);
    }
    const hideSideMenu = () => {
        setToggle(false);
    }
    const links = [
        {
            icon: <IoSearch />,
            name: "Search"
        },
        {
            icon: <BiSolidOffer />,
            name: "offers",
            sup: "New"
        },
        {
            icon: "",
            name: "Help"
        },
        {
            icon: <MdAssignmentInd />,
            name: "Sign In"
        },
        {
            icon: <MdOutlineShoppingCart />,
            name: "Cart",
            sup: "(2)"
        }
    ]
    
    return(
        <>
            <div className='black-overlay w-full h-full fixed duration-500' onClick={hideSideMenu} style={{
                opacity: toggle ? 1 : 0,
                visibility: toggle ? "visible" : "hidden",
                zIndex:99999999999

            }}>
                <div onClick={(e) => {
                    e.stopPropagation();
                }}  className='w-[500px] bg-white h-full absolute duration-[400ms]'
                    style={{
                        left: toggle ? '0%' : '-100%'
                    }}>

                </div>
            </div>
            <header className='p-[15px] shadow-xl text-[#686b78] sticky top-0 bg-white z-[9999]'>
                <div className='max-w-[1200px] mx-auto flex items-center'>
                    <div className='w-[100px] '>
                        <img src="imgi_140_Swiggy-emblem.png" className='w-full' alt=""/>
                    </div>
                    <div className=''>
                        <span className='font-bold border-b-[3px] '>Ratanada</span> Jodhpur,Rajastha,India <MdKeyboardArrowDown fontSize={25} className='inline text-[#fc8091] cursor-pointer' onClick={showSideMenu}/>

                    </div>
                    <nav className='hidden md:flex list-none gap-7 ml-auto text-[18px] font-semibold'>
                        {
                            links.map(
                                (link, index) => {
                                    return <li key={index} className='cursor-pointer flex hover:text-[#FD9139] items-center gap-2'>
                                        {link.icon}
                                        {link.name}
                                        <sup> {link.sup} </sup>

                                    </li>
                                }
                            )
                        }
                    </nav>

                </div>

            </header>
        </>
    )
}