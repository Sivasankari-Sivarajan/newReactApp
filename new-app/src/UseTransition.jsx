import { useState, useTransition } from "react";

export default function UseTransition() {
    const [input, setInput] = useState("");
    const [list, setList] = useState([]);
    const [isPending, startTransition] = useTransition();

    const handleChange = (e) => {
        setInput(e.target.value);
        startTransition(() => {
            const data = [];
            for (let i = 0; i < 10000; i++) {
                data.push(e.target.value);
            }
            setList(data);
        });
    };

    return (
        <>
            <input
                value={input}
                onChange={handleChange}
            />
            {isPending && <h3>Loading...</h3>}
            {list.Map((item, index) => (
                <p key={index}>{item}</p>
            ))}
        </>
    );
}