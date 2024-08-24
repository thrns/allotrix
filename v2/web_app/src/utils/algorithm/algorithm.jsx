
//database
import { readata,normalise } from "./database/database"
import { get_new_rows,header1,header2,readrows,norm,formula } from "./spreadsheet/spreadsheet";
import { committee } from "./committee/committee";
import { country } from "./country/country";
import { pertinancy} from "./pertinancy/pertinancy";
import { output } from "./outputer/output";
import { official_country_maker } from "./ai/official_country";




export async function header(sheetid) {
    try {
      const data = await readrows(sheetid);
  
      // Log the data to inspect its structure
  
      if (!data || !data || !data["ogSheetData"]) {
        throw new Error('Invalid data structure');
      }
  
      var header_row = data["ogSheetData"][0];
      const head1 = await header1(header_row);
      const head2 = await header2(header_row);
  
      return [head1, head2];
    } catch (error) {
      console.error('Error in header function:', error);
      throw error; // Re-throw the error after logging it
    }
  }
export async function row_finder(user,sheetid){
    //database 
    const d = await readata(user,`matrixData/${user.uid}`);
    const data = await normalise(d);
    //const h = await normalise(data);

    //spreadsheet
    const new_rows = await get_new_rows(sheetid);
    return [new_rows,data,d] ;
}

export async function output_maker(row,header,allotment){
  //mun rank
  var formula_inputs = [];
  const cols = ["best delegate","previous mun experience count","high commendation","special mention"]
  for (var col in cols){
      var value = row[header[0][cols[col]]];
      if (value == ""){ //empty column
          formula_inputs.push(0);
      }else{
          formula_inputs.push(Number(value));
      }
  }
  const mun_rank = formula_inputs[0]*4 + formula_inputs[1]*1 + formula_inputs[2]*3 +formula_inputs[3]*2  


  const name = row[header[0]["full name"]];
  const email = row[header[0]["email id"]];
  const phone = row[header[0]["contact number"]];
  const commitee = allotment[0][0];
  const country = allotment[0][2];
  const pert = allotment[0][1];
  const reason = allotment[1];
  if (commitee == "waitlist"){
    const co_name = row[header[0]["co delegate name"]];
    const co_email = row[header[0]["co delegate email id"]];
    const co_phone = row[header[0]["co delegate phone number"]];
    var output = [name,co_name,email,co_email,phone,co_phone,mun_rank,commitee,pert,reason]
  }else if(row[header[0]["committee type"]].toLowerCase() == "double delegation"){
    const co_name = row[header[0]["co delegate name"]];
    const co_email = row[header[0]["co delegate email id"]];
    const co_phone = row[header[0]["co delegate phone number"]];
    var output = [name,co_name,email,co_email,phone,co_phone,mun_rank,commitee,country,pert,reason]
  }else {
    var output = [name,email,phone,mun_rank,commitee,country,pert,reason]

  }

  return [output,commitee];

}
async function official_c_maker(countries,committees){
  const non_comm = ["aippm" , "us senate" ,"lok sabha" ,"tnla","icc","icj","us congress","ccc","continue crisis committee","ipc","ipj","ipp","photography","journalism", "ad hoc"];
  console.log("committees:", committees)
