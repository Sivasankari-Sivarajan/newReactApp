import { useState, useRef, useEffect, useLayoutEffect, useInsertionEffect, useImperativeHandle, forwardRef } from "react";

const Child = forwardRef((props, ref) => {
    const inputRef = useRef();

    useImperativeHandle(ref, () => ({
        focus: () => inputRef.current.focus()
    }));

    return <input ref={inputRef} />;
});

function HooksError() {
    const [count, setCount] = useState(0);
    const childRef = useRef();

    useEffect(() => {
        console.log("Effect:", count);
    }, [count]);

    useLayoutEffect(() => {
        document.title = "Count: " + count;
    }, [count]);

    useInsertionEffect(() => {
        const style = document.createElement("style");
        style.innerHTML = "body { background: lightblue }";
        document.head.appendChild(style);
    }, []);

    return (
        <div>
            <h2>{count}</h2>

            <Child ref={childRef} />

            <button onClick={() => childRef.current.focus()}>

                Focus Input
            </button>

            <button onClick={() => setCount(count + 1)}>

                Increment
            </button>
        </div>

    );

}

export default HooksError;