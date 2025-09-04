import {useEffect, useState} from "react";
import {useAddPostsMutation, useGetPostsQuery} from "../../../services/jsonPlaceholderApi.ts";

export function AddPost() {
    const {refetch} = useGetPostsQuery();
    const [addPost, {data: addData, error: addError, isLoading: isAddLoading, isSuccess: isSuccessAdded}] = useAddPostsMutation()
    const [addPostData, setAddPostData] = useState({
        title: '',
        body: ''
    })

    useEffect(() => {
        if (addData && isSuccessAdded){
            refetch()
        }
    }, [addData, isSuccessAdded]);

    if (addError) return 'Something went wrong :(';

    return (
        <form onSubmit={(e) => {
            e.preventDefault()
            addPost(addPostData)
        }}>
            <input placeholder="Title" value={addPostData.title} type="text" onChange={(e) => setAddPostData({...addPostData, title: e.target.value})}/>
            <input placeholder="Body" value={addPostData.body} type="text" onChange={(e) => setAddPostData({...addPostData, body: e.target.value})} />
            <input disabled={isAddLoading} value="Submit" type="submit"/>
        </form>
    );
}