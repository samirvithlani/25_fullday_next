
import UserCreationForm from "@/components/UserCreation";
import { Suspense } from "react";


export default function UserCreationPage(){

    return<main className="mt-4">
        <Suspense fallback={<p>Form is loading..</p>}>
            <UserCreationForm></UserCreationForm>
        </Suspense>
    </main>


}