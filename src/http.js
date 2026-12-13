const api_url = "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json"

export async function fetchCoffee(){
    const response = await fetch(api_url)
    
  
    if(!response.ok){
        throw new Error("Something went wrong");
    }

    const data = await response.json();

 

    return data;
}