import { useState,useEffect } from "react";
import { fetchCoffee } from "../../http";
import Card from "../Card/Card";
import classes from './CoffeeList.module.css'


export default function CoffeeList(){
    const [isLoading, setIsLoading] = useState(true)
    const [coffeeData,setCoffeeData] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {

      setError(null)
  
       async function getAllCoffee(){
         try{
            const coffee = await fetchCoffee();
            setCoffeeData(coffee);

         }
         catch (error){
            setError(error.message)
         }
         finally{
            setIsLoading(false)
         }
       }

       getAllCoffee();

    }, [])


    return (
        <div className={classes["coffee-list"]}>
            {isLoading && !error && <p>Loading...</p>}
            {!isLoading && error && <p>{error}</p>}
            {coffeeData.length == 0 && !isLoading && !error && <p>No results</p>}
            {coffeeData.length > 0 && coffeeData.map((coffee) => (
                <Card key={coffee.id} coffee={coffee}/> 
            ))}
        </div>
    )
}