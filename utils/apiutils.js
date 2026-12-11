const{test,expect}=require('@playwright/test');
test('api validation',async({request}) =>{
    const response=await request.get('https://reqres.in/api/users?page=2');
    expect(response.status()).toBe(200);
    const responsebody=JSON.parse(await response.text());
    console.log(responsebody);
})