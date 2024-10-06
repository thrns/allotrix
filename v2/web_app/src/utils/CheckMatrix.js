import { getFirestore, doc, getDoc } from "firebase/firestore";
import { allotrixDb } from "./allotrixFirebase"; // Import your Firebase app initialization

// Initialize Firestore

async function CheckMatrix(user) {
  const UID = user?.uid;

  try {
    const userDocRef = doc(allotrixDb, `user_data/${UID}`);
    const userDoc = await getDoc(userDocRef);

    if (userDoc.exists()) {
      const data = userDoc.data();
      const { matrixSpreadsheet, allotmentMatrixSpreadsheet } = data;

      // Check if both URLs are present and not empty
      if (matrixSpreadsheet && allotmentMatrixSpreadsheet) {
        return true;
      } else {
        console.warn("Matrix or Allotment URLs are missing or empty");
        return false;
      }
    } else {
      console.warn("No user data available");
      return false;
    }
  } catch (error) {
    console.error("Error checking matrix:", error);
    return false;
  }
}

export { CheckMatrix };
