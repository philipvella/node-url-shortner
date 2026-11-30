import { redirect } from "react-router";
import { collection, getDocs } from "firebase/firestore/lite";
import { db } from "~/firebase.server";
import type { Route } from "./+types/$linkId";

export const meta: Route.MetaFunction = () => {
    return [
        {title: "New Remix App"},
        {name: "description", content: "Welcome to Remix!"},
    ];
};

export const loader = async ({params}: Route.LoaderArgs) => {
        const urlCol = collection(db, 'urls');
        const urlSnapshot = await getDocs(urlCol);
        const urlList = urlSnapshot.docs.map(doc => doc.data());
        const foundItem = urlList.find(c=> c.short === params.linkId);
        if(foundItem)
        return redirect( foundItem.long);

    return {urlList};
}

export default function PostRoute() {
    return (<div>Url Not found</div>)
}
