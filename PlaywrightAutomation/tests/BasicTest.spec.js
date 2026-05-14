import {test,expect} from "@playwright/test";

test('My first test',async ({page}) =>{
expect(12).toBe(12);
});

test.skip('My second test',async ({page}) =>{
expect(10).toBe(10);
});

test('My third test',async ({page}) =>{
expect(17).toBe(17);
});

test('My fourth test',async ({page}) =>{
expect(13).toBe(13);
});