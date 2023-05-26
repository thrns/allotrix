import { allotrixRealDb } from "./allotrixFirebase";
import { ref, get } from "firebase/database";

 async function CheckMatrix(user) {
    const UID = user.uid;

    try {
        const matrixRef = ref(allotrixRealDb, `matrixData/${UID}`);

        const snapshot = await get(matrixRef);

        if (snapshot.exists()) {
            console.log(snapshot.val());
            return true;
        } else {
            console.warn("No data available");
            return false;
        }
    } catch (error) {
        console.error("Error checking matrix:", error);
        return false;
    }
}

export  {CheckMatrix};