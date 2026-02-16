export const metadata={
    title: "Posts",
    description: "List of posts",
};

async function getPosts()
{
    const res= await fetch("https://jsonplaceholder.typicode.com/posts");

    const posts= await res.json();
    return posts.slice(0,10);
}


export default async function PostPage()
{
    const posts= await getPosts();

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-center">
                Posts
            </h2>

            <div className="grid gap-4">
                {posts.map((post) => (
                    <div key={post.id} className="bg-white p-4 rounded shadow">
                        <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
                        <p className="text-gray-700">{post.body}</p>
                        </div>  
                ))}
            </div>
        </div>
    );
}