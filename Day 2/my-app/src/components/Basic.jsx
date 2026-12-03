import { useEffect, useState } from "react";

function Basic() {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function getApp() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`);
                }
                const result = await response.json();
                setData(result);
            } catch (err) {
                setError(err.message);
            }
        }

        getApp();
    }, []);

    return (
        <>
            <h1>Hello Everyone</h1>
            {error && <p>{error}</p>}
            {data && (
                <p>
                    {data.title} <br />
                    ID: {data.id}
                </p>
            )}
        </>
    );
}

export default Basic;