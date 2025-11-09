import React from "react";

export default function ButtonForm({ label, handleClick, children, style = "" }) {
  const styledChild =
    React.isValidElement(children)
      ? React.cloneElement(children, {
          className: `${children.props.className || ""} text-white`,
        })
      : children;

  return (
    <button
      className={
        "w-full py-2 px-5 flex justify-center items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl shadow-md transition-all duration-200 " +
        style
      }
      onClick={handleClick}
    >
      <span>{label}</span>
      {styledChild}
    </button>
  );
}
