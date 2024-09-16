import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";
import { partsU, partsI } from "./constant";

const api_keys = [
  "AIzaSyDPNKuS2A31vrUOad8hKC7ZmlEZV2AybbI",
  "AIzaSyDEyDrwVeMrF6NNB1CDvCJYNOBkRiswkj0",
  "AIzaSyCa-HOBqOQBBiTikTDbadtlkSHO251NtAE",
  "AIzaSyCzY3rjsuM5Uc8Vu6lwKrfTumyHYNCCNyM",
  "AIzaSyCGXVN821G2BQ9jFzaAjE2j5BbxF76z0qQ",
  "AIzaSyAXkFsGcnSh8QrN-CXCPAR4ettUAJ1lYC4",
  "AIzaSyDkuggsyE4fCkH-gMFKiB_RWzUHF-N6AdM",
  "AIzaSyCFalmaI97Ky_-hs2y0i5nB6t7KJMCkVRM",
  "AIzaSyDC7It7hAq91hVuLHxuWvb5u3DzxxV_f1Q",
]; //"AIzaSyDkuggsyE4fCkH-gMFKiB_RWzUHF-N6AdM"

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 64,
  maxOutputTokens: 8192,
  responseMimeType: "text/plain",
};

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
async function run(parts, agenda, prefCountry, listCountry) {
  const apiKey = api_keys[getRandomNumber(0, api_keys.length - 1)];
  const genAI = new GoogleGenerativeAI(apiKey);

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  if (parts === partsU) {
    parts.push({
      text: `input: "Constants: \\n" +
    \`committee_agenda: ${agenda}
\` +
    \`delegate_preferred_country: ${prefCountry}
\` +
    \`array_of_countries_available: ${listCountry} 
\` +
    "\\n" +
    "Given the constants above, since the delegate_preferred_country is not available, allot the delegate a new country from the array_of_countries_available, considering the committee_agenda and the delegate_preferred_country. The newly_allotted_country should be a closest ally to the delegate_preferred_country with regards to the agenda. If no country is a close ally to delegate_preferred_country then return \\"none\\" as the newly_allotted_country. Additionally, provide the reason why the newly_allotted_country was chosen in the reason_for_the_allotment."`,
    });
  } else {
    parts.push({
      text: `input: "Constants: \\n" +
    \`committee_agenda: ${agenda}
\` +
    \`delegate_preferred_politician: ${prefCountry}
\` +
    \`array_of_politicians_available: ${listCountry} 
\` +
    "\\n" +
    "Given the constants above, since the delegate_preferred_politician is not available, allot the delegate a new politician from the array_of_politicians_available, considering the committee_agenda and the delegate_preferred_politician. The newly_allotted_politician should be a member of the same party as the delegate_preferred_politician or from an allied party of the delegate_preferred_politician. If no politician is in array_of_politicians_available then return "none" as the newly_allotted_politician. Additionally, provide the reason why the newly_allotted_politician was chosen in the reason_for_the_allotment."`,
    });
  }

  const result = await model.generateContent({
    contents: [{ role: "user", parts }],
    generationConfig,
  });
  return result.response.text();
}

function out_data_fixer(data) {
  while (true) {
    data = data.trim();
    var index = data.indexOf("json") + 4;
    if (index == 3) {
      break;
    }
    data = data.slice(index);
  }
  data = data.slice(0, -3);

  return data;
}
export async function countryChanger(parts, agenda, prefCountry, listCountry) {
  try {
    //before updating sheets check if alloting is true

    const isAlloting = localStorage.getItem("alloting");

    if (isAlloting == "false") {
      console.log("Alloting is false, not updating sheets");
      return;
    }

    const data = await run(parts, agenda, prefCountry, listCountry);
    const trimmedData = out_data_fixer(data);
    //console.log(typeof(data));
    //const trimmedData = data.trim().slice(7, -3);
    console.log(trimmedData); // remove
    const jsonObject = JSON.parse(trimmedData);
    //console.log(jsonObject); // remove
    var newlyAllottedCountry = jsonObject.newly_allotted_country;
    var reasonForAllotment = jsonObject.reason_for_the_allotment;
    //console.log(reasonForAllotment); // remove
  } catch (error) {
    var newlyAllottedCountry = "none";
    var reasonForAllotment = "";
  }

  return [newlyAllottedCountry, reasonForAllotment];
}

//const committee_agenda = "Developing and executing a roadmap for reforms during the tenure of 3rd NDA government over the next 5 years.";
//const delegate_preferred_country = "K. Annamalai";
//const array_of_countries_available = ["Rahul Gandhi", "Narendra Modi", "Amit Shah", "Priyanka Gandhi"];

//countryChanger(partsI, committee_agenda, delegate_preferred_country, array_of_countries_available);
