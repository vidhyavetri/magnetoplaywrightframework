const base = require('@playwright/test');
exports.test = base.test.extend({
    loginpage: async({page},use)=>{
        const {loginpage}=require('../pages/loginpage');
        const loginpageinstance=new loginpage(page);
        await use(loginpageinstance);
    },
    productpage: async({page},use)=>{
        const {productpage}=require('../pages/productpage');
        const productpageinstance=new productpage(page);
        await use(productpageinstance);
    }











});