import React from "react";  

interface cardProps{
    children: React.ReactNode;
    className?: string;
    hover?:boolean;
}

export default function Card({
    children,
    className="",
    hover= true,
} : cardProps){

    const baseStyles= "bg-white rounded-lg overflow-hidden shadow-sm";

    const hoverStyles= hover ? "hover:shadow-lg transition-shadow duration-300" : "";
    
    const cardStyles= `${baseStyles} ${hoverStyles} ${className}`;


    return(
        <div className={cardStyles}>
            {children}
        </div>
    );
    }