import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
export default function Display(info){
    console.log(info.info);
    return(
        <>
 <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="140"
        image={info.info.humidity>=80?"https://imgs.search.brave.com/sLnkluNSimgETm176FLr4k5P32JsO03z2rB_OUJr2MM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNjA5/MDAxODM3L3Bob3Rv/L3dhbGtpbmctaW4t/dGhlLXJhaW4uanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPVJK/MFVXVU9vUXU3dEZC/UWlrWmZvUVN5QnA4/V202Wk5KT0lOanRU/UXFLTVk9"
            :info.info.temperature>=25?"https://imgs.search.brave.com/YIhdTPCK5z5GYbM5dF4NPTqAgOeIWu1iL9WtibO7hkg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9icmlnaHQtc3Vu/bnktZGF5LWxhbmRz/Y2FwZS1kZXNrdG9w/LXdhbGxwYXBlcl81/Mzg3Ni0xMTMzOTIw/LmpwZz9zZW10PWFp/c19oeWJyaWQmdz03/NDAmcT04MA"
            :"https://imgs.search.brave.com/MRkuAJ-Np4QikozLwS-ItEtQEz5n2EM_Wie3Ivh4gwI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9oaXBz/LmhlYXJzdGFwcHMu/Y29tL2htZy1wcm9k/L2ltYWdlcy9nZXR0/eWltYWdlcy00NjA2/ODIxMTEtNjUzYThm/ODdiM2M3ZS5qcGc_/Y3JvcD0wLjk5MTIz/MTg1MjgxMDExOTN4/dzoxeGg7MCww"}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
        {info.info.city}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Temperature: {info.info.temperature} &#8451; <br/>
            Humidity: {info.info.humidity }% <br/>
            Min-Temperature:{info.info.minTemperature}  &#8451; <br/>
            Max-Temperature: {info.info.maxTemperature }&#8451; <br/>
            Feels-Like: {info.info.feelsLike }&#8451; <br></br>
            Description: {info.info.description}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  
        </>
    )
}
