import { Global } from "./Global";

// GetProfile implementation
export const GetProfile = async (userId, setState) => {
    try {
        const request = await fetch(Global.url + "user/profile/" + userId, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": localStorage.getItem("token")
            }
        });

        const data = await request.json();

        if (data.status === "success") {
            setState(data);
            return data;
        } else {
            throw new Error("Error fetching user profile");
        }
    } catch (error) {
        console.error("Error in GetProfile:", error);
        throw error;
    }
};
