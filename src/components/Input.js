import React from "react";

function Input(
    {
        type="text",
        name,
        placeholder,
        value,
        onChange,
    }
)
{
return(
    <input
    type={type}
    name={name}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    className="input"
    />
);
}

export default Input;