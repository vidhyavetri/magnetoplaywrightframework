class productpage {

constructor(page){
this.page=page;
this.addtocart=page.locator('#add-to-cart-sauce-labs-backpack');
this.carticon=page.locator('.shopping_cart_link');
this.checkoutbutton=page.locator('#checkout');
this.firstname=page.locator('#first-name');
this.lastname=page.locator('#last-name');
this.postalcode=page.locator('#postal-code');
this.continuebutton=page.locator('#continue');
this.finishbutton=page.locator('#finish');
}
async addtocartclick(){

await this.addtocart.click();
await this.carticon.click();

}
async checkoutclick(fname,lname,pcode){

await this.checkoutbutton.click();
await this.firstname.fill(fname);
await this.lastname.fill(lname);
await this.postalcode.fill(pcode);
await this.continuebutton.click();
}
async finishCheckout(){
await this.finishbutton.click();
}
}

module.exports={productpage};