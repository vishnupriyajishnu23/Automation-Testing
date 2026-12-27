import {test,expect} from '@playwright/test';
test.describe('hooks test',()=>{

test.beforeAll('before all hooks',()=>{
    console.log("before all runs once before all tests")
    
})
test.beforeEach('before each hooks',()=>{
    console.log("before each runs before each test")
})
test('test1',async({page})=>{
    console.log("test1 runs")
    
})
test ('test2',async({page})=>{
    console.log("test2 runs")
    
})
test.afterEach('after each Hooks',()=>{
    console.log("after each runs after each test")
    
})
test.afterAll('after allHooks',()=>{
    console.log("after all runs once after all tests")
    
})
})