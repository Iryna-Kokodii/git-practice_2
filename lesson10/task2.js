function fetchPost() {
    return fetch('https://jsonplaceholder.typicode.com/posts/1')
        .then(response => response.json())
        .then(post => {
            console.log('Post info:');
            console.log(`ID: ${post.id}`);
            console.log(`UserId: ${post.userId}`);
            console.log(`Title: ${post.title}`);
            console.log(`Body: ${post.body}`);
            return post;
        });
}

function fetchComments() {
    return fetch('https://jsonplaceholder.typicode.com/comments?postId=1')
        .then(response => response.json())
        .then(comments => {
            console.log(comments);
            return comments;
        });
}

fetchPost();
fetchComments();
