const axios = require("axios");

describe("homework 11", () => {
    test("Task 1: Get 1 post", async () => {
        const response = await axios.get(
            "https://demoqa.com/BookStore/v1/Book?ISBN=9781449325862"
        );
        const post = response.data;

        expect(response.status).toBe(200);
        expect(post.isbn).toBe('9781449325862');
        expect(post.title).toBe('Git Pocket Guide');
        expect(post.author).toBe('Richard E. Silverman');

    });


    test('Task 2: Create new post', async () => {
        const newPost = {
            title: 'New Post',
            body: 'This is a new post',
            userId: 1
        };

        const response = await axios.post('https://jsonplaceholder.typicode.com/posts', newPost);
        const createdPost = response.data;

        expect(response.status).toBe(201);
        expect(newPost.title).toBe(createdPost.title);
        expect(newPost.body).toBe(createdPost.body);
        expect(newPost.userId).toBe(createdPost.userId);
        console.log('Created Post:', createdPost);
    })

    test('Task 3: Update post', async () => {
        const updatedPost = {
            title: 'Updated Post',
            body: 'This is an updated post',
            userId: 1
        };

        const response = await axios.put('https://jsonplaceholder.typicode.com/posts/1', updatedPost);
        const post = response.data;

        expect(response.status).toBe(200);
        expect(post.title).toBe(updatedPost.title);
        expect(post.body).toBe(updatedPost.body);
        expect(post.userId).toBe(updatedPost.userId);
    })

    test('Task 4: Delete post', async () => {
        const response = await axios.delete('https://jsonplaceholder.typicode.com/posts/1');
        expect(response.status).toBe(200);
    })

})




