/* ===========================================================
   OFFERS SETTINGS - yahan se sab offers badalte hain

   Naya offer jodna ho: neeche wale offer ka poora { ... } block
   copy karo, uske baad comma (,) lagakar paste karo, aur badlo.
   Offer band karna ho: enabled: false karo (ya block hata do).
   Badalne ke baad commit karo, 2-5 minute me site par aa jayega.

   Date aur time likhne ke tareeke (start aur end dono me):
     "2026-12-25"        = sirf din. start me us din subah 12 baje se,
                           end me us din raat 11:59 tak
     "2026-12-25 18:30"  = din aur time (24 ghante wala time)
   =========================================================== */

window.FARKIYA_OFFERS_SETTINGS = {
  percentDiscountOnOffers: false   // false = combo par % discount nahi lagega | true = lagega
};

window.FARKIYA_OFFERS = [

  {
    id: "doomsday",                          // chhota naam, bina space ke. Har offer ka alag
    enabled: true,                           // true = chalu | false = band
    title: "Doomsday Special",               // offer ka naam
    tag: "Combo offer",                      // upar chhota label (jaise "Festival offer")
    subtitle: "Paneer pizza ke saath coffee",// neeche chhoti line

    items: [                                 // offer me kaun si cheezein (menu ke naam ka hissa)
      { find: "paneer pizza", qty: 1 },
      { find: "coffee", qty: 1 }
    ],

    oldPrice: 190,                           // purana price (kata hua dikhega). Nahi dikhana to 0
    price: 150,                              // offer ka price

    start: "2026-12-14",                               // kab se. Khali = abhi se
    end: "2026-12-18 23:59",                 // kab tak. Khali = jab tak band na karo

    theme: "green"                           // rang: "green", "red" ya "gold"
  }

];
