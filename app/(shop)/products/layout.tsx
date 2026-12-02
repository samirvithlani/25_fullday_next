import React from "react";

export default function ProductLayoutPage({children}:{children:React.ReactNode}){
    return (
        <main>
            <h1>free delivery above 99*</h1>
            {children}
        </main>
    )
}