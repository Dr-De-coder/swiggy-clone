import { useEffect, useState } from 'react'
import React from 'react'
import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";
import Card from "../components/Card";

export default function TopRest() {
    const[data,setData] = useState([]);

    const fetchTopRestaurant = async () => {
        const response = await fetch('http://localhost:5000/top-restaurant-chains');
        const apiData = await response.json();
        setData(apiData);
    }

    useEffect(
        () => {
            fetchTopRestaurant();
        }, []
    )
    return (
         <div className='max-w-[1200px] mx-auto px-2'>
                <div className='flex my-3 items-center justify-between'>
                    <div className='text-[25px] font-bold'>Top restaurant chains in jodhpur</div>
                    <div className='flex'>
                        <div className='flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2'><FaArrowLeft /></div>
                        <div className='flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2'><FaArrowRight /></div>
                    </div>
                </div>
                <div className='flex gap-5 overflow-hidden'>
                    {
                        data.map(
                            (d, i) => {
                                return <Card width="w-full md:w-[273px]" {...d} key={i}/>
                            }
                        )
                    }
                </div>
        </div>
    )
}