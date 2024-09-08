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
