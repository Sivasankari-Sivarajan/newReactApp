import { useState, useDeferredValue } from "react";

export default function UseDeferredValue() {
    const [query, setQuery] = useState("");
    const deferredQuery = useDeferredValue(query);
    return (
        <>
            <input
                value={query}
                onChange={(e) =>
                    setQuery(e.target.value)
                }
            />
            {/* <SearchResults
                query={deferredQuery}
            /> */}
        </>
    );
}