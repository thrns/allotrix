import { IoEllipseSharp } from "react-icons/io5";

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


export  function country(data,count,random){
    var depth = dim_finder(data);
    if (depth == 2){
        var d = data_sort(data,pert,order);
    }else if(depth == 3){
        var d = []
        for (var i in data){ //index is a string
            d.push(data_sort(data[i],count,Number(i),random));
        }
    }

    return d;
}
function randomiser(data,pertinancy){
    var perts = ["mostPertinent","moderatelyPertinent","leastPertinent"];
    perts = perts.slice(perts.indexOf(pertinancy));
    for (var perti in perts){
        for (var i in data){
            if (data[i][1] == perts[perti]){
                return Number(i);
            }
        }
    }
}
function data_sort(data,count,i,random){
    var data2 = data.map(ind => ind[2].toLowerCase().trim())
    var l = []
    if (i+1 <= count.length){
        for (var j in count[i]){
            var s = [];
            while(true){
                var index = data2.indexOf(count[i][j].toLowerCase().trim());
                if (count[i][j] == "" && count[i][j] == "-"){
                    if (random[0] && (data.length != 0)){ //only one country is allowed
                        var index = randomiser(data,random[1]);
                        s.push(data[index]);
                        
                        //deleting element
                        var dat_1 = data.splice(0,index);
                        var dat_2 = data.splice(1,data.length);
                        data = dat_1.concat(dat_2);
                        var dat_1 = data2.splice(0,index);
                        var dat_2 = data2.splice(1,data2.length);
                        data2 = dat_1.concat(dat_2);    
                        break;  
                    }else{
                        break;
                    }
                }else if (index == -1){
                    break;
                }
                s.push(data[index]);
                
                //deleting element
                var dat_1 = data.splice(0,index);
                var dat_2 = data.splice(1,data.length);
                data = dat_1.concat(dat_2);
    
    
                var dat_1 = data2.splice(0,index);
                var dat_2 = data2.splice(1,data2.length);
                data2 = dat_1.concat(dat_2);                
            }
            l.push(s);
        }
        l.push(data);
    }else{

        //what do to here
        l.push(data);
    }
    return l;
}
