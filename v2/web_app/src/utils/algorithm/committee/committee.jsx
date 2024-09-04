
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
            i += 2;
            break

        }
            
        lim = lim[0];
    }
    return i
}

export async function committee(data,comm){
    var depth = dim_finder(data);
    //console.log(depth)
    if (depth == 2){
        var d = data_sort(data,comm);
    }

    return d;
}

function data_sort(data,comm){
    var data2 = data.map(ind => ind[0].toLowerCase())
    var l = [];
    for (var com in comm){
        var setu = [];
        while (true){
            var ind = data2.indexOf(comm[com].toLowerCase());
            if (ind ==  -1){
                break;
            }
            setu.push(data[ind]);

            //deleting element
            var dat_1 = data.slice(0,ind);
            var dat_2 = data.slice(ind+1,data.length);
            data = dat_1.concat(dat_2)

            var dat_1 = data2.slice(0,ind);
            var dat_2 = data2.slice(ind+1,data.length);
            data2 = dat_1.concat(dat_2)

        }
        l.push(setu);
    }
    l.push(data);
    return l;
}


 