const { Basepage: BasePage } = require('../utils/Basepage');
class loginpage extends BasePage {
constructor(page){
super(page);
this.username=page.locator('#user-name');
this.password=page.locator('#password');
this.loginbutton=page.locator('#login-button');
}
 async login(user,pass){
  await this.fill(this.username, user);
  await this.fill(this.password, pass);
  await this.click(this.loginbutton);
}
}
module.exports={loginpage};


