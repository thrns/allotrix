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

        //loading all the committee
        var i = 1;
        var pref = "committee preference "
        var comm = [];
        while (true){
            var index = header2[pref+`${i}`]
            if (index === undefined){
                break;
            }

            comm.push(row[index]);
            i += 1
        }
        // normalising the commitees
        var com_length = comm.length;
        //var com = new Set(comm); //removing duplicate elements
        //var comm = Array.from(com);
        //var comm = comm.filter(element=> element != ''); //removing all empty cols

        //loading all countries
        var countries = []
        for (var i = 1 ; i < com_length+1 ;i+=1){
            var con = [];
            var j = 1;
            while (true){
                var pref = `country preference ${j} (committee ${i})`
                var index = header2[pref]
                if (index === undefined){
                    break;
                }

                con.push(row[index]);  //fix '' issue here
                j += 1
            }
            countries.push(con)
        }




    }else{
        //loading all the committee
        var i = 1;
        var pref1 = "committee preference "
        var pref2 = " (double delegation)"
        var comm = [];
        while (true){
            var index = header2[pref1+`${i}`+ pref2]
            if (index === undefined){
                break;
            }

            comm.push(row[index]);
            i += 1
        }

        var com_length = comm.length;

        //loading all countries
        var countries = []
        for (var i = 1 ; i < com_length+1 ;i+=1){
            var con = [];
            var j = 1;
            while (true){
                var pref = `committee ${i} (double delegation) country preference ${j}`
                var index = header2[pref]
                if (index == undefined){
                    break;
                }

                con.push(row[index]);  //fix '' issue here
                j += 1
            }
            countries.push(con)

        }

    }

    //loading pertinancy
    var pert = formula(row,header1,all_data);

    return [comm,countries,pert]

}

// export async function get_new_rows(spreadsheetIds){
//     const data = await readrows(spreadsheetIds);
//     var og_data = data[0]["data"]["ogSheetData"];
//     var dup_chk_data = data[0]["data"]["dup_chkSheetData"];

//     console.log(dup_chk_data);

//     if (dup_chk_data.length != og_data.length){
//         //var write_dup = await writerows(spreadsheetIds,'DUP_CHK',og_data); //dup chk writing

//         var new_rows = og_data.splice(dup_chk_data.length,og_data.length);
//         //og_data = og_data.concat(new_rows);
//         //var write_dup = await writerows(spreadsheetIds,'DUP',og_data);
//     }
//     return new_rows;
// }

export async function get_new_rows(spreadsheetIds) {

    const data = await readrows(spreadsheetIds);
    const og_data = data["ogSheetData"];
    const dup_chk_data = data["dup_chkSheetData"];


    let new_rows = [];

    const headerRow = og_data[0];
    const emailIndex = headerRow.findIndex(cell => cell.trim().toLowerCase().includes('email'));


    const dupChkEmails = new Set(dup_chk_data.slice(1).map(row => row[emailIndex]));

    if (og_data.length > dup_chk_data.length) {
        const newOGRows = og_data.slice(dup_chk_data.length);

        const seenEmails = new Set();


        new_rows = newOGRows.filter(row => {
            const email = row[emailIndex];
            if (!dupChkEmails.has(email) && !seenEmails.has(email)) {
                seenEmails.add(email);
                return true;
            }
            return false;
        });
    }
    return new_rows;
}

export function formula(row,header1,all_data){
    var formula_inputs = [];
    const cols = ["best delegate","previous mun experience count","high commendation","special mention"]
    for (var col in cols){
        var value = row[header1[cols[col]]];
        if (value == ""){ //empty column
            formula_inputs.push(0);
        }else{
            formula_inputs.push(Number(value));
        }
    }
    const mun_rank = formula_inputs[0]*4 + formula_inputs[1]*1 + formula_inputs[2]*3 +formula_inputs[3]*2
    
    const cons = all_data["constraints"];
    const perts = ['mostPertinent','moderatelyPertinent','leastPertinent']
    for (var i in perts){
        if (mun_rank >= cons[perts[i]]){
            var pertinancy = perts[i];
            break;
        }
    }
    return pertinancy;
}

