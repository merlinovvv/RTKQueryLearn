import {PostsList} from "../../features/posts/ui/PostsList.tsx";
import {AddPost} from "../../features/posts/ui/AddPost.tsx";

export function Posts() {
    return <div className="flex flex-col gap-10 items-center px-10">
        <AddPost/>
        <PostsList/>
    </div>;
}