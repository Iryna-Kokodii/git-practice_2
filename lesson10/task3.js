//v1
async function getPostAndComments() {
    try {
        const response1 = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        const post = await response1.json();
        console.log('Post info:');
        console.log(`ID: ${post.id}`);
        console.log(`UserId: ${post.userId}`);
        console.log(`Title: ${post.title}`);
        console.log(`Body: ${post.body}`);
        const response2 = await fetch('https://jsonplaceholder.typicode.com/comments?postId=1');
        const comments = await response2.json();
        console.log('Comments:', comments);
        return { post, comments };
    } catch (error) {
        console.error('Error fetching post:', error);
    }
}

getPostAndComments();

//v2
async function fetchPost() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    return await response.json();
}

async function fetchComments() {
    const response = await fetch('https://jsonplaceholder.typicode.com/comments?postId=1');
    return await response.json();
}

async function getPostAndCommentsv2() {
    try {
        const post = await fetchPost();
        const comments = await fetchComments();
        console.log('Post info:');
        console.log(`ID: ${post.id}`);
        console.log('Comments:', comments);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

getPostAndCommentsv2();
