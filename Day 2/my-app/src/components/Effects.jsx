import { useEffect } from "react";

function Effects() {
    useEffect(() => {
        console.log("Hi from UseEffect");
        const timer = setInterval(() => {
            console.log("HELLO students");
        }, 1000);

        return () => {
            clearInterval(timer);
            console.log("Timer stopped");
        };
    }, []);

    return (
        <>
            <h1>timer console</h1>
        </>
    );
}

export default Effects;