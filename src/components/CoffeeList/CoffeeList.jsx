import { useState,useEffect } from "react";
import { fetchCoffee } from "../../http";
import Card from "../Card/Card";
import classes from './CoffeeList.module.css'


export default function CoffeeList(){
    const [isLoading, setIsLoading] = useState(true)
    const [coffeeData,setCoffeeData] = useState([]);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState("all");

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


    const filteredCoffee = 
        filter == "available" 
        ? coffeeData.filter((coffee) => coffee.available) 
        : coffeeData


    return (
        <>
        
      
        <div className={classes.filters}>
            <button className={filter === "all" ? classes.active : ""} onClick={() => setFilter("all")} >All Products</button>
            <button className={filter === "available" ? classes.active : ""} onClick={() => setFilter("available")} > Available Now</button>
        </div>



        <div className={classes["coffee-list"]}>
            {isLoading && !error && <p>Loading...</p>}
            {!isLoading && error && <p>{error}</p>}
            {filteredCoffee.length == 0 && !isLoading && !error && <p>No results</p>}
            {filteredCoffee.length > 0 && filteredCoffee.map((coffee) => (
                <Card key={coffee.id} coffee={coffee}/> 
            ))}
        </div>

        </>
    )
}