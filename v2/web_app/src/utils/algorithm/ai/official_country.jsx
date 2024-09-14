import  {GoogleGenerativeAI}  from "@google/generative-ai";
import { prompt } from "./cons_of_country.jsx";

// Access your API key as an environment variable (see "Set up your API key" above)
const api_keys = ["AIzaSyClwczniGRKrboMoOgP-aL6l9r_Y8bDa4g","AIzaSyD574tTcTHnw0GM6tg8UUCa_RpdDnyLapk","AIzaSyBZQyZ2ytVONAXiPyhvVzglMfsYtDBPyG4","AIzaSyCvgtnXlyFMxKIHR53UPMMa5SAaCRmBBZE","AIzaSyDPNKuS2A31vrUOad8hKC7ZmlEZV2AybbI"]
const api_key = api_keys[getRandomNumber(0,api_keys.length-1)]

const genAI = new GoogleGenerativeAI(api_key);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash"});


function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
export async function official_country_maker(countries) {
  prompt.push({text:`input: following the format from the above examples give official country names of [${countries}].the output must contain an array of the official names of the countries.the output must not contain any explaination`})
  const result = await model.generateContent(prompt);
  const response = await result.response;
  var text = response.text().trim();
  text = error_manager(text);
  const t = text.slice(1,-1);
  const cout = array_giver(t);
  return cout;
}

function error_manager(data){
  var old_data = "";
  while (true){
    var index = data.indexOf('\n');

    if (index == -1){
      if (data.indexOf('```') != -1){
        data = old_data.slice(0,-3).trim();
        console.log(data);
      }
      break;
    }
    old_data = data;
    data = data.slice(index).trim();
  }
  return data;
}
  
  
function array_giver(cout){
  var countries = [];
  while (true){

     //before updating sheets check if alloting is true

     const isAlloting = localStorage.getItem("alloting");

     if (isAlloting == "false") {
       console.log("Alloting is false, not updating sheets");
       return;
     }
     
    var index = cout.indexOf(',');
    if (index == -1){
      var c = cout.slice(0,index).trim();
      var d = c.slice(1,c.length);
      countries.push(d);
      break;
    }
    var c = cout.slice(0,index).trim();
    var d = c.slice(1,c.length-1)
    countries.push(d);
    cout = cout.slice(index+1,cout.length);
  }
  return countries;
}


//var r = await official_country_maker(['india']);
//console.log(r);
