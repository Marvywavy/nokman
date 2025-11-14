import React from "react";  

//Here are the rules for using this button
interface ButtonProps {
    children: React.ReactNode; //Rule 1: You MUST put some text/content inside the button
    variant?: "primary" | "secondary"; //Rule 2: You can choose between primary and secondary styles
    onClick?: () => void;
    className?: string;
    type?: "button" | "submit";
    
}

//I'm creating a button factory called 'Button'
export default function Button({
    children,
    variant = "primary",
    onClick,
    className = "",
    type = "button",
}: ButtonProps) {

    const baseStyles = "px-8 py-3 rounded font-semibold transition duration-200";

    const variantStyles = {
        primary: "bg-yellow-700 text-white hover:bg-yellow-600",
        secondary: "bg-white border text-yellow-700  hover:bg-gray-100"
    };

    const buttonStyles = `${baseStyles} ${variantStyles[variant]} ${className}`;

    return (
        <button
            type={type}
            className={buttonStyles}
            onClick={onClick}
        >
            {children}
        </button>
    );

}
