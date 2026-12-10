import { useState, useEffect, useLayoutEffect } from "react";

export default function UseLayoutEffect() {
    const [value, setValue] = useState(0);

    useLayoutEffect(() => {
        console.log("useLayoutEffect");
    });

    useEffect(() => {
        console.log("useEffect");
    });

    return (
        <button onClick={() => setValue(value + 1)}>
            {value}
        </button>
    );
}
