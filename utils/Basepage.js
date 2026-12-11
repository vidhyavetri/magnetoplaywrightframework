class Basepage{

constructor(page){
    this.page=page;
}
async click(locator){
    await locator.waitFor();
    await locator.click();
}
async fill(locator,text){

await locator.fill(text);
}
async gettext(locator){
    return await locator.textContent();
}
}
module.exports={Basepage};