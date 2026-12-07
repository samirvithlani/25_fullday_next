import UserListComponent from "@/components/UserListComponent";
import { Suspense } from "react";

export default function UserListPage(){

    return<main>
        <Suspense fallback="userlist loading..">
            <UserListComponent></UserListComponent>
        </Suspense>
    </main>
}