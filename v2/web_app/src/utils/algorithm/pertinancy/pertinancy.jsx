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
    }

    return d;
}
function data_sort(data,pert,order){

     //before updating sheets check if alloting is true

     const isAlloting = localStorage.getItem("alloting");

     if (isAlloting == "false") {
       console.log("Alloting is false, not updating sheets");
       return;
     }
     
    var data2 = data.map(ind => ind[1].toLowerCase().trim());
    var l = []

    //setting the order
    order = order.map(x => x.toLowerCase().trim())
    pert = pert.toLowerCase().trim();
    var o = order.indexOf(pert);

    if (o != 0){
        if (o == order.length -1){
            order = [pert];
        }else{
            var l1 = order.splice(o);
            order = l1          
        }
    }


    for (var p in order){
        var setu = [];
        while (true){
            var ind = data2.indexOf(order[p]);
            //console.log(ind);
            if (ind ==  -1){
                break;
            }
            setu.push(data[ind]);

            //deleting element
            var dat_1 = data.splice(0,ind);
            var dat_2 = data.splice(1,data.length);
            data = dat_1.concat(dat_2);


            var dat_1 = data2.splice(0,ind);
            var dat_2 = data2.splice(1,data2.length);
            data2 = dat_1.concat(dat_2);

            //console.log(data2);

        }
        l.push(setu);
    }
    
    return l;
}
