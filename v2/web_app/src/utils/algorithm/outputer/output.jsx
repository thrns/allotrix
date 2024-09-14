import { countryChanger } from "../ai/prompt";
import { partsI,partsU } from "../ai/constant";
import { allotrixApp } from "../../allotrixFirebase";
import { pertinancy } from "../pertinancy/pertinancy";
import { all } from "axios";

function refer(block,user_data){
    if (block.toLowerCase().trim() == 'committee'){
        var d = user_data[0];
    }else if(block.toLowerCase().trim() == 'country'){
        var d = user_data[1];
    }else if(block.toLowerCase().trim() == 'pertinancy'){
        var d = user_data[2];
    }


    return d;
}

function dim_finder(data){
    var i = 0;
    var lim = data;
    while (true){
        if (lim.length != 0){
            if (lim[0] == lim){
                i -= 1;
                break;
            }
            i+=1;

        }else{ //length of list is zero
            i += 2
            break

        }
            
        lim = lim[0];
    }
    return i
}


function one_order(data,order,user_data){
    console.log("this is one order")
}
function two_order(data,order,user_data){
    console.log("this is two order")
}

async function three_order(data,order,user_data,algo_type,all_data){

     //before updating sheets check if alloting is true

     const isAlloting = localStorage.getItem("alloting");

     if (isAlloting == "false") {
       console.log("Alloting is false, not updating sheets");
       return;
     }

    var allotment = [];

    for (var i in data){ //data is user's com preferences



         //before updating sheets check if alloting is true

     const isAlloting = localStorage.getItem("alloting");

     if (isAlloting == "false") {
       console.log("Alloting is false, not updating sheets");
       return ;
     }
        
        if (Number(i) <= refer(order[0],user_data).length-1){
            var order_one = refer(order[0],user_data)[i]; //commitee name
            for (var j in data[i]){
                if (Number(j) <= refer(order[1],user_data)[i].length-1){ //countries in a committee
                    var order_two = refer(order[1],user_data)[i][j]; //country name 

                    //console.log(order_one,order_two,data[i][j]);

                    for (var k in data[i][j]){ //pertinancy

                        //before updating sheets check if alloting is true

     const isAlloting = localStorage.getItem("alloting");

     if (isAlloting == "false") {
       console.log("Alloting is false, not updating sheets");
       return ;
     }
                        var order_three = refer(order[2],user_data)[k]
                        if (data[i][j][k].length != 0){
                            allotment = data[i][j][k][0]
                        }


                        

                        //alloted
                        if (allotment.length != 0){
                            break;
                        }

                    }
                }else{ //closest country after iterating through countries in a committee
                    if (algo_type.toLowerCase() == "Allot the closest country to delegate's preference".toLowerCase()){
                        const non_comm = ["aippm" , "us senate" ,"lok sabha" ,"tnla","icc","icj","us congress","ccc","continue crisis committee","ipc","ipj","ipp","photography","journalism", "ad hoc"];
                        var commitee = order_one

                        var parts  = "";
                        if (non_comm.indexOf(commitee) != -1){ //non committee
                            parts = partsI;

                        }else{ //normal commitees
                            parts = partsU;
                        }
                        const [countries,num_coun_pert] = get_countries(all_data,commitee,user_data[2]);
                        console.log(countries)
                        if (countries.length !=0){
                            const committee_agenda = get_agenda(all_data,commitee);
                            var c = refer(order[1],user_data)[i];
                            for(var pref_count in c){

                                //before updating sheets check if alloting is true

     const isAlloting = localStorage.getItem("alloting");

     if (isAlloting == "false") {
       console.log("Alloting is false, not updating sheets");
       return ;
     }

                                const del_pref_count = c[pref_count];
                                var allot = await countryChanger(parts, committee_agenda, del_pref_count, countries);
                                console.log(allot);
                                //var allot = [countries[0], "ai model brrr"];
                                if (allot[0] != "none" && (countries.indexOf(allot[0]) != -1)){
                                    const alloted_country = allot[0]
                                    console.log("look here",countries.indexOf(allot[0]) != -1);
                                    const perinancy = pert_finder(alloted_country,countries,num_coun_pert);
                                    console.log(perinancy);
                                    if (commitee.indexOf("-") != -1){ //double delegate checker
                                        const c1 = commitee.slice(0,commitee.indexOf("-")).toUpperCase();
                                        const c2 = commitee.slice(commitee.indexOf("-"));
                                        commitee = c1.concat(c2);
    
                                    }else{
                                        commitee = commitee.toUpperCase()
                                    }
                                    allotment = [commitee,perinancy,alloted_country]

                                    const reason = allot[1];
                                    return [allotment,reason];
                                                                  
                                }
    
                            }                            
                        }
                    }
                }
                if (allotment.length != 0){
                    break;
                }
                
            }


        }else{ //closest country after interating though all commitee
            if (algo_type.toLowerCase() == "Proceed with next committee perference".toLowerCase()){
                const commitees = refer(order[0],user_data)
                for (var comm in commitees){

//before updating sheets check if alloting is true

const isAlloting = localStorage.getItem("alloting");

if (isAlloting == "false") {
  console.log("Alloting is false, not updating sheets");
  return ;
}

                    const non_comm = ["aippm" , "us senate" ,"lok sabha" ,"tnla","icc","icj","us congress","ccc","continue crisis committee","ipc","ipj","ipp","photography","journalism", "ad hoc"];
                    var commitee = commitees[comm];

                    var parts  = "";
