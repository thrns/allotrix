import { allotrixRealDb } from "../../../utils/allotrixFirebase";
import { ref,get } from "firebase/database";





//functions
export async function readata(user,path){

     //before updating sheets check if alloting is true

     const isAlloting = localStorage.getItem("alloting");

     if (isAlloting == "false") {
       console.log("Alloting is false, not updating sheets");
       return;
     }

    const UID = user.uid;
    try {
        const matrixRef = ref(allotrixRealDb, path);
        const snapshot = await get(matrixRef);

        if (snapshot.exists()) {
            //console.log(snapshot.val());
            return snapshot.val();
        } else {
            console.warn("No data available");
            return false;
        }
    } catch (error) {
        console.error("Error checking matrix:", error);
        return false;
    }
}
async function writedata(tree,data){
    try{
        const dbref = ref(db);
        const snapshot = await set(ref(db,tree),data);

    } catch(error){
        console.error(error);
    }    
}

export async function normalise(data){

     //before updating sheets check if alloting is true

     const isAlloting = localStorage.getItem("alloting");

     if (isAlloting == "false") {
       console.log("Alloting is false, not updating sheets");
       return;
     }

     
    var matrix = data["allotmentMatrix"]
    var list = []
    for (var comm in matrix){
        var pertinancy = matrix[comm];
        for (var pert in pertinancy){
            var countries = pertinancy[pert];
            for (var count in countries){
                list.push([comm,pert,countries[count]]);
            }
        }
        
    }
    return list;

}


//var data = await readata('6Uh7o7LcMWVT4qAiWW4iI1dH1m43')
//var f = await normalise(data);
//process.exit();