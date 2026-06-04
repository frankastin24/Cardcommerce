const  { view } = require( '../fuseo/view.js');

class CardCommerce {

    static home(request,context) {
        return view('public/home',{},context);
    }   
      
} 

module.exports = CardCommerce;