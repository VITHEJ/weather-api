import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import Display from './display.jsx';

export default function search(){
  let API_URL="https://api.openweathermap.org/data/2.5/weather?";

  let API_KEY="9f148ceb43f2b68b9f2d379cdec23aca"
    let [city,setCity]=useState("");
    let [err,setErr]=useState(false);
    let [weather,setWeather]=useState(
        { city:"",
            temperature:"",
            humidity:"",
            minTemperature:"",
            maxTemperature:"",
            feelsLike:"",
            description:""}
    );
    let changeCity=(e)=>{
        setCity(e.target.value);
    }

    let onSearch=async(event)=>{
        event.preventDefault();
        console.log("Searching for city:",city);
      setCity("");
        setErr(false);
        let url=`${API_URL}q=${city}&appid=${API_KEY}&units=metric`;
        console.log(url);
        try{
              let response=await fetch(url);
        let data=await response.json();
        
        let res={
            city:data.name,
            temperature:data.main.temp,
            humidity:data.main.humidity,
            minTemperature:data.main.temp_min,
            maxTemperature:data.main.temp_max,
            feelsLike:data.main.feels_like,
            description:data.weather[0].description

        }
        console.log(res);
        return setWeather(res);
        }catch(error){
         setErr(true);
        }
      

    }
    return (
        <>
        <form>
             <TextField id="outlined-basic" label="City Name" variant="outlined" 
             value={city} 
             onChange={changeCity}
             />
        <br/>
          <br/>

         <Button variant="contained" onClick={onSearch}>Search</Button>
        </form>
       
        {err && <div style={{color:'red'}}>No Such Place Found!</div>}
<br></br>
<br></br>
             <Display info={weather}/>
        
       

        </>
    )
}