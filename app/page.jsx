"use client";
import React from "react";
import Header from "../components/Header";
import dynamic from "next/dynamic";
import { useState } from "react";

const Map = dynamic(() => import("../components/map"), {
  ssr: false,
});

const Page = () => {
  const [data, setData] = useState(null);

  return (
    <div className="flex flex-col h-screen">
      <Header data={data} setData={setData}/>
      <Map data={data} />
    </div>
  );
};

export default Page;
