/*
import {google} from 'googleapis';
import creds from '../keys/key.json' assert {type:'json'};

//authentification
const auth = new google.auth.GoogleAuth({
    credentials: creds,
    scopes: "https://www.googleapis.com/auth/spreadsheets",
});
const sheets = google.sheets({version: 'v4',auth});
*/

import axios from 'axios';


export async function readsheet(spreadsheetId){
    const res = await sheets.spreadsheets.get({spreadsheetId:spreadsheetId});
    return res
}

// async function createsheet(spreadsheetIds,titles){
//     try{
//         const request = {spreadsheetId:spreadsheetIds,
//                          resource:{requests:[{addSheet:{properties:{title: titles}}}]}};
//         const response = await sheets.spreadsheets.batchUpdate(request);
//         console.log("sheet created");
//     }catch(error){
//         console.error(error);
//     }

// }

// export async function writerows(spreadsheetIds,ranges,value){
//     try{
//         const response = await sheets.spreadsheets.values.update({
//             spreadsheetId:spreadsheetIds,
//             range: ranges,
//             valueInputOption: "USER_ENTERED",
//             resource:{
//                 values: value
//             }

//         });
//         console.log("sheet written");
//     }catch(error){
//         console.error(error);
//     }
// }

export async function readrows(spreadsheetIds){
    try {
        const response = await axios.post(
            `${import.meta.env.VITE_BACKEND_APIS}/api/sheets/get-og-and-dup_chk`,
            {
              sheet: spreadsheetIds,
            },
            {
                headers: {
                  'Content-Type': 'application/json'
                }
            }
        );

        return response.data;
    }catch(error){
        console.error("failed to get sheet")
        return false;
    }
}

export async function header1(headerrow){
    const headerow = headerrow.map(head => head.toLowerCase().trim());
    var cols = {"full name":0,
                  "email id":0,
                  "contact number":0,
                  "previous mun experience count":0,
                  "best delegate":0,
                  "high commendation":0,
                  "special mention":0,
                  "committee type":0,
                  "co delegate name":0,
                  "co delegate email id":0,
                  "co delegate phone number":0};

    for(var head in cols){
        var f = headerow.indexOf(head);
        cols[head] = f;
    }
    return cols
}

export async function header2(headerrow){
    const headerow = headerrow.map(head => head.toLowerCase().trim());
    var cols = ["committee preference {",
                "country preference { (committee })",
                "committee preference { (double delegation)",
                "committee } (double delegation) country preference {"];

    var colly = {};
    for (var head in cols){
        var h = cols[head];
        var i = 1;
        var g = h.indexOf('{');
        var k = h.indexOf('}');
        if (k == -1){
            while (true){
                h = h.slice(0,g) + `${i}` + h.slice(g+1)
    
                var index = headerow.indexOf(h)
                if (index == -1){
                    break;
                }
    
                i+=1;
                colly[h] = index
            }            
        }else{ // country finding and putting 
            while (true){
                var j = 1;
                while(true){
                    if (Number(head) == cols.length-1){ //seperating the delegation
                        var l = h.slice(0,k) + `${i}` + h.slice(k+1,g) + `${j}` +h.slice(g+1);
                    }else{
                        var l = h.slice(0,g) + `${j}` + h.slice(g+1,k) + `${i}` +h.slice(k+1);

                    }
                    var index = headerow.indexOf(l)
                    if (index == -1){
                        break;
                    }
                    j += 1;
                    colly[l] = index


                }
                i+=1;

                if (Number(head) != cols.length -1){ //seperatings the delegations
                    if(headerow.indexOf(`country preference 1 (committee ${i})`) == -1){
                        break
                    }
                }else{
                    if (headerow.indexOf(`committee ${i} (double delegation) country preference 1`) == -1){
                        break
                    }
                }                
            }            
        }
    }
    return colly;

}
export async function norm(row,header1,header2,all_data){

    console.log("row", row,"header1", header1,"header2",  header2,"all_data", all_data)

    console.log("row of header of com type", row[header1["committee type"]])
    //checking for committee type
    if (row[header1["committee type"]].toLowerCase().trim() == "single delegation"){

