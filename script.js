


let btn=document.querySelector('.check-button')
console.log(btn)

btn.addEventListener('click', function (){
    let inputValue= document.querySelector('input').value;
    console.log(inputValue)

    const apiKey = "7c98d0de87194fd9995111536242503";
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${inputValue}`;

    let weatherLoc=document.getElementById('city')
    let region=document.getElementById('region')
    let temp=document.getElementById('temperature')

    fetch(url).then(respose => respose.json())
    .then(data=>
    {
        console.log(data)
        weatherLoc.innerText='City ' + data.location.name;
        region.innerText='Region ' + data.location.region;
        temp.innerText='Temp ' + data.current.temp_c + 'C'
    }
    )

})