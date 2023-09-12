import React from 'react';

interface ButtonActionProps {
    label: string;
    onClick: () => void;
}

const ButtonAction: React.FC<ButtonActionProps> = ({ label, onClick }) => {
    return (
        <button
            className={` 
            px-4 
            py-2 
            rounded-full 
            text-orange 
            border
            border-orange-400 
            transition 
            duration-300 
            font-semibold
            hover:bg-orange-300
            hover:text-black
            `}
            onClick={onClick}
        >
            {label}
        </button>
    );
}

export default ButtonAction;
