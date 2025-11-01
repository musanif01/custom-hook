
import { useState, useEffect } from "react";


function useFetch (url, method = "GET") {
    
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(false);
    const [err, setErr] = useState(null)
    

    // useEffect(() => {
    //     setIsLoading(true)
    //     fetch(url, { method })
    //     .then(res => res.json())
    //     .then(data => setData(data))
    //     .catch(err => setErr(err))
    //     .finally(() => setIsLoading(false))
        
    // }, [])

    const getData = async () => {
        setIsLoading(true);
        try {
            const response = await fetch(url, { method });
            
            const data = await response.json();
            if (response.status === 200) {
                setData(data);
                setIsLoading(false);
                return;
            }
            setErr(data);
            setIsLoading(false);
        } catch (err) {
            setErr(err);
            setIsLoading(false);
        }
    }

    useEffect(() => {
        getData();
    }, [])


      return {data, err, isLoading}
      
      
 
       
   

}
 
export default useFetch;