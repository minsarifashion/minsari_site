// EDIT THIS FILE to change prices, stock and photos.
// stock: number available per size. 0 = sold out (shows "Notify me").
window.MINSARI = {
  whatsapp: '254110989983',
  delivery: [ // shorts only; coats deliver free
    {id:'cbd',   label:'Rider delivery within Nairobi CBD', fee:300, pod:true},
    {id:'nrb',   label:'Rider delivery to other Nairobi areas', fee:500, pod:true},
    {id:'out',   label:'Outside Nairobi, within Kenya', fee:400, pod:false},
    {id:'pickup',label:'Pick up at our Starmall shop (Nairobi CBD)', fee:0, pod:true}
  ],
  products: [
    {id:'camel', code:'MS-C1', type:'coat', cat:'teddy', name:'Camel Teddy Coat', price:11999, color:'Camel',
     imgs:['camel1','camel2','camel3','camel4'],
     stock:{S:0,M:1,L:0,XL:1},
     desc:'A long, relaxed teddy coat in soft, tightly curled faux fleece. Notched collar, vertical welt pockets, a camel-beige satin-finish lining and one button on each front panel. Easy over knits and tailoring.'},
    {id:'cream', code:'MS-CR1', type:'coat', cat:'teddy', name:'Cream Teddy Coat', price:11999, color:'Ivory cream',
     imgs:['cream1','cream2','cream3'],
     stock:{S:0,M:1,L:0,XL:0},
     desc:'The same easy teddy shape in soft ivory cream. Light, warm and quietly elegant, with vertical welt pockets and a clean notched collar.'},
    {id:'brown', code:'MS-B1', type:'coat', cat:'belted', name:'Brown Belted Coat', price:13999, color:'Chocolate brown',
     imgs:['brown1','brown2','brown3','brown4'],
     stock:{S:0,M:1,L:1,XL:1},
     desc:'Chocolate-brown faux leather lined throughout in cream plush faux fur. Cream fur collar and cuffs, fine cream piping on the seams, fur-edged patch pockets and a matching tie belt.'},
    {id:'black', code:'MS-BK1', type:'coat', cat:'belted', name:'Black Belted Coat', price:13999, color:'Black',
     imgs:['black1','black2','black3','black4','black5'],
     stock:{S:0,M:1,L:0,XL:0},
     desc:'Pebbled black faux leather lined throughout in plush black faux fur, with fur collar and cuffs, fur-edged patch pockets and a matching tie belt.'},
    {id:'shorts', code:'MS-SH1', type:'shorts', cat:'shorts', name:'Faux Leather Pleated Shorts', price:2299, color:'Cognac',
     imgs:['shorts1','shorts2','shorts3','shorts4','shorts5','shorts6'],
     stock:{S:2,M:2,L:3,XL:4},
     desc:'High-waisted, wide-leg pleated shorts in cognac faux leather (100% polyester PU) with a matching knot tie belt that adjusts the waist.'}
  ]
};
