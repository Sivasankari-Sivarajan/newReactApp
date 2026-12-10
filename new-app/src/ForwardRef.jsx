import { forwardRef, useImperativeHandle, useRef } from "react";

const CustomInput = forwardRef((props, ref) => {
    const inputRef = useRef();
    useImperativeHandle(ref, () => ({
        focusInput() {
            inputRef.current.focus();
        },
        clearInput() {
            inputRef.current.value = "";
        }
    }));

    return <input ref={inputRef} />;

});

export default CustomInput;

function ForwardRefParent() {
    const inputRef = useRef();
    return (
        <>
            <CustomInput ref={inputRef} />
            <button onClick={() => inputRef.current.focusInput()}>
                Focus
            </button>
            <button onClick={() => inputRef.current.clearInput()}>
                Clear
            </button>
        </>
    );
}
