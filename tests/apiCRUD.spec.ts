import { test, expect } from '@playwright/test'

test.describe('API CRUD Testing', () => {

test('POST - Create Post', async ({ request }) => {

const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
data: {
title: 'Playwright API Testing',
body: 'Learning API automation',
userId: 1
}
})

expect(response.status()).toBe(201)

const body = await response.json()

expect(body.title).toBe('Playwright API Testing')

})


test('GET - Fetch User', async ({ request }) => {

const response = await request.get('https://jsonplaceholder.typicode.com/users/1')

expect(response.status()).toBe(200)

const body = await response.json()

expect(body.id).toBe(1)

})


test('PUT - Update Post', async ({ request }) => {

const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
data: {
id: 1,
title: 'Updated Title',
body: 'Updated body',
userId: 1
}
})

expect(response.status()).toBe(200)

})


test('DELETE - Delete Post', async ({ request }) => {

const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1')

expect(response.status()).toBe(200)

})

})