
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
