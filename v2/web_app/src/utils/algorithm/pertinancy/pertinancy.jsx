function dim_finder(data){

     //before updating sheets check if alloting is true

     const isAlloting = localStorage.getItem("alloting");

     if (isAlloting == "false") {
       console.log("Alloting is false, not updating sheets");
       return;
     }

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


export async function pertinancy(data,pert,order){

     //before updating sheets check if alloting is true

     const isAlloting = localStorage.getItem("alloting");

     if (isAlloting == "false") {
       console.log("Alloting is false, not updating sheets");
       return;
     }

    var depth = dim_finder(data);
    //console.log(depth);
    if (depth == 2){
        var d = data_sort(data,pert,order);
    }else if(depth == 3){
        var d = [];
        for (var i in data){
            d.push(data_sort(data[i],pert,order) )
        }
    }else if (depth == 4){
        var d = [];
        for(var i in data){
            var s = [];
            for (var j in data[i]){
                s.push(data_sort(data[i][j],pert,order))
            }
            d.push(s);
        }
