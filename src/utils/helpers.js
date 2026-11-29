import { arrayRemove, arrayUnion, doc, updateDoc } from "firebase/firestore";
import { Template1, Template2 } from "../designs";
import { toast } from "react-toastify";
import { db } from "../config/firebase.config";

export { FiltersData, initialTags } from "./tags";

export const TemplatesData = [
  { id: `template1-${Date.now()}`, name: "Template1", component: Template1 },
  { id: `template2-${Date.now()}`, name: "Template2", component: Template2 },
];

export const adminIds = ["116066160874334281494", "25000924"];

export const saveToCollections = async (user, data, fetch) => {
  if (!user?.collections?.includes(data?._id)) {
    const docRef = doc(db, "users", user?.uid);

    await updateDoc(docRef, {
      collections: arrayUnion(data?._id),
    })
      .then(() => {
        toast.success("Added to collections successfully");
      })
      .catch((error) => {
        toast.error("Something Went Wrong Try again later..");
      });
  } else {
    const docRef = doc(db, "users", user?.uid);

    await updateDoc(docRef, {
      collections: arrayRemove(data?._id),
    })
      .then(() => {
        toast.success("Removed from collections successfully");
      })
      .catch((error) => {
        toast.error("Something Went Wrong Try again later..");
      });
  }
};

export const saveToFavourites = async (user, data) => {
  if (!data?.favourites?.includes(user?.uid)) {
    const docRef = doc(db, "templates", data?._id);

    await updateDoc(docRef, {
      favourites: arrayUnion(user?.uid),
    })
      .then(() => {
        toast.success("Added to favorites successfully");
      })
      .catch((error) => {
        toast.error("Something Went Wrong Try again later..");
      });
  } else {
    const docRef = doc(db, "templates", data?._id);

    await updateDoc(docRef, {
      favourites: arrayRemove(user?.uid),
    })
      .then(() => {
        toast.success("Removed from favorites successfully");
      })
      .catch((error) => {
        toast.error("Something Went Wrong Try again later..");
      });
  }
};
