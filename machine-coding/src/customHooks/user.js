import { useEffect, useState } from "react";

function useFetch(url) {
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [err, setErr] = useState(null)

    useEffect(() => {
        fetch(url)

            .then((data) => {
                return data.json()
            })
            .then((data) => {
                setData(data.users)
            })
            .catch((error) => {
                setErr(error)
            })
            .finally(() => {
                setIsLoading(false)
            })
    }, [])

    return { data: data, isLoading: isLoading, err: err }
}

export { useFetch }