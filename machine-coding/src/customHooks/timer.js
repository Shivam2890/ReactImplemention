import { useEffect, useState } from "react";

function useTimer(sec) {
    const [timer, setTimer] = useState(sec)
    useEffect(() => {
        const interval = setInterval(() => {

            setTimer((prev) => {

                if (prev <= 0) {
                    return 0
                }
                return prev - 1

            })
        }, 1000);

        if (timer <= 0) {
            clearInterval(interval)
        }

        return () => {
            clearInterval(interval)
        }
    }, [])

    return timer
}
export { useTimer }