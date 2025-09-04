import {useGetPostsQuery} from "../../../services/jsonPlaceholderApi.ts";
import type {PostApiProps} from "../../../types/posts.ts";

export function PostsList() {
    const {data, error, isLoading} = useGetPostsQuery()

    if (error) return 'Something went wrong :('

    if (isLoading) return 'Loading...'

    return (
        <div className="grid grid-cols-5 gap-5">
            {data?.map(({title, id, body}: PostApiProps) => (
                <section className="card" key={id}>
                    <h3 className="">{title}</h3>
                    <p className="mt-5">{body}</p>
                </section>
            ))}
        </div>
    );
}