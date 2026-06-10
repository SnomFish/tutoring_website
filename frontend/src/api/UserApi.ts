import { apiFetch } from "./HttpClient";
import { RoleSummary } from "./RoleApi";


const BASE_URL = "/api/user";


export interface UserSummary {
    username: string,
    longitude: number,
    latitude: number
}


export interface Profile {
    username: string,
    email: string,
    createdAt: string,
    crimePreference: number,
    themePreference: string | null,
    friends: UserSummary[],
    friendRequest: UserSummary[],
    roles: RoleSummary[]
}


export function me() {
    return apiFetch<Profile>(`${BASE_URL}/me`);
}


export function changePassword(
    oldPassword: string,
    newPassword: string
) {
    return apiFetch<void>(`${BASE_URL}/password`, {
        method: "POST",
        body: JSON.stringify({
            oldPassword,
            newPassword
        })
    });
}