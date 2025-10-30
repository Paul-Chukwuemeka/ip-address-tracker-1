'use client'
import React, { use } from "react";
import { useState,useEffect } from "react";
import fetchData from "@/utils/fetchData";



const Header = ({data,setData}) => {
    const [query,setQuery] = useState('')

    useEffect(()=>{
      async function get(){
        const res = await fetchData()
        setData(res)
      }
      get()
    },[])
  
  return (
    <div className="h-1/3 relative flex flex-col items-center p-6 bg-[url('/images/pattern-bg-desktop.png')] bg-cover bg-no-repeat bg-center">
      <h1 className="text-4xl font-bold text-white">IP Address Tracker</h1>
      <form className="w-full rounded-lg my-10 overflow-hidden max-w-xl bg-white flex items-center h-1/4 "
      onSubmit={async (e)=>{
        e.preventDefault()
        if(!query) return
        const res = await fetchData(query)
        setData(res)
      }}
      >
        <input
          type="text"
          placeholder="Search for any IP address or domain"
          className="flex-1 p-4 outline-none bg-transparent"
          value={query}
          onChange={(e)=>setQuery(e.target.value)}
        />
        <button className="bg-black text-white h-full w-15 flex items-center justify-center">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </form>
      <div className="p-10 z-999 [&_div]:p-4 [&_h2]:font-semibold [&_h2]:text-gray-500 [&_h2]:text-lg [&_p]:font-semibold [&_p]:text-3xl [&_div]:flex-1 flex items-center bg-white rounded-xl absolute bottom-0 translate-y-1/2 w-10/11 max-w-7xl h-3/5 shadow-2xl ">
        <div>
          <h2>IP Address</h2>
          <p>{data ? data.query : "loading"}</p>
        </div>
        <hr />
        <div>
          <h2>Location</h2>
          <p>{data ? `${data.country}, ${data.city}` : "loading"}</p>
        </div>
        <hr />

        <div>
          <h2>Timezone</h2>
          <p>{data ? data.timezone : "loading"}</p>
        </div>
        <hr />

        <div>
          <h2>ISP</h2>
          <p>{data ? data.isp : "loading"}</p>
        </div>
      </div>
    </div>
  );
};

export default Header;
