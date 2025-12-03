import { Scale3D } from 'lucide-react';
import b1 from '../assets/birthdaycakes/b1.jpg';
import b2 from '../assets/birthdaycakes/b2.jpg';
import b3 from '../assets/birthdaycakes/b3.jpg';
import b4 from '../assets/birthdaycakes/b4.jpg';
import b5 from '../assets/birthdaycakes/b5.jpg';
import b6 from '../assets/birthdaycakes/b6.jpg';
import b7 from '../assets/birthdaycakes/b7.jpg';
import b8 from '../assets/birthdaycakes/b8.jpg';
import w1 from '../assets/weddingcake/w1.jpg';
import w2 from '../assets/weddingcake/w2.jpg';
import w3 from '../assets/weddingcake/w3.jpg';
import w4 from '../assets/weddingcake/w4.jpg';
import w5 from '../assets/weddingcake/w5.jpg';
import w6 from '../assets/weddingcake/w6.jpg';
import w7 from '../assets/weddingcake/w7.jpg';
import w8 from '../assets/weddingcake/w8.jpg';
import se1 from '../assets/seasonalcake/se1.jpg';
import se2 from '../assets/seasonalcake/se2.jpg';
import se3 from '../assets/seasonalcake/se3.jpg';
import se4 from '../assets/seasonalcake/se4.jpg';
import se5 from '../assets/seasonalcake/se5.jpg';
import se6 from '../assets/seasonalcake/se6.jpg';
import se7 from '../assets/seasonalcake/se7.jpg';
import se8 from '../assets/seasonalcake/se8.jpg';
import t1 from '../assets/themecake/t1.jpg';
import t2 from '../assets/themecake/t2.jpg';
import t3 from '../assets/themecake/t3.jpg';
import t4 from '../assets/themecake/t4.jpg';
import t5 from '../assets/themecake/t5.jpg';
import t6 from '../assets/themecake/t6.jpg';
import t7 from '../assets/themecake/t7.jpg';
import t8 from '../assets/themecake/t8.jpg';
import cup1 from '../assets/cupcakes/cup1.jpg';
import cup2 from '../assets/cupcakes/cup2.jpg';
import cup3 from '../assets/cupcakes/cup3.jpg';
import cup4 from '../assets/cupcakes/cup4.jpg';
import cup5 from '../assets/cupcakes/cup5.jpg';
import cup6 from '../assets/cupcakes/cup6.jpg';
import cup7 from '../assets/cupcakes/cup7.jpg';
import cup8 from '../assets/cupcakes/cup8.jpg';
import p1 from '../assets/pastry/p1.jpg';
import p2 from '../assets/pastry/p2.jpg';
import p3 from '../assets/pastry/p3.jpg';
import p4 from '../assets/pastry/p4.jpg';
import p5 from '../assets/pastry/p5.jpg';
import p6 from '../assets/pastry/p6.jpg';
import p7 from '../assets/pastry/p7.jpg';
import p8 from '../assets/pastry/p8.jpg';
import baby1 from '../assets/specialcake/baby1.jpg';
import bride from '../assets/specialcake/bride.jpg';
import fa from '../assets/specialcake/fa.jpg';
import mom from '../assets/specialcake/mom.jpg';
import te from '../assets/specialcake/te.jpg';
import gym from '../assets/specialcake/gym.jpg';
import  yoga from '../assets/specialcake/yoga.jpg';
import gr from '../assets/specialcake/gr.jpg';
import cu1 from '../assets/customizedcake/cu1.jpg';
import cu2 from '../assets/customizedcake/cu2.jpg';
import cu3 from '../assets/customizedcake/cu3.jpg';
import cu4 from '../assets/customizedcake/cu4.jpg';
import cu5 from '../assets/customizedcake/cu5.jpg';
import cu6 from '../assets/customizedcake/cu6.jpg';
import cu7 from '../assets/customizedcake/cu7.jpg';
import cu8 from '../assets/customizedcake/cu8.jpg';






const cakeDetailsList = [
    {
        name: "Chocolate Cake",
        rating: 4.8,
        price: "300",
        description:
            "A rich and moist chocolate cake topped with creamy chocolate ganache. Made with the finest cocoa, this cake is perfect for every chocolate lover's delight.",
        weights: ["500 g", "1 kg", "2 kg"],
        imageUrl: b1,
        category: "birthday"
    },
    {
        name: "Red Velvet Cake",
        rating: 4.6,
        price: "350",
        description:
            "A light and fluffy vanilla cake with a smooth buttercream frosting, delivering the perfect balance of sweetness and texture.",
        weights: ["500 g", "1 kg", "2 kg"],
        imageUrl: b2,
        category: "birthday"
    },
    {
        name: "Light chocolate Cake",
        rating: 4.9,
        price: "500",
        description:
            "A luxurious red velvet cake with a rich cream cheese frosting, perfect for any special occasion.",
        weights: ["500 g", "1 kg", "2 kg"],
        imageUrl: b3,
        category: "birthday"
    },
    {
        name: "Pink Flower Cake",
        rating: 4.7,
        price: "400",
        description:
            "A classic Black Forest cake layered with fresh cherries, whipped cream, and chocolate shavings.",
        weights: ["500 g", "1 kg", "2 kg"],
        imageUrl: b4,
        category: "birthday"
    },
    {
        name: "Dar chocolate cake",
        rating: 4.5,
        price: "300",
        description:
            "A delightful strawberry cake with fresh strawberry compote and a smooth strawberry buttercream frosting.",
        weights: ["500 g", "1 kg", "2 kg"],
        imageUrl: b5,
        category: "birthday"
    },
    {
        name: "White Cake",
        rating: 4.6,
        price: "450",
        description:
            "A heavenly coffee-infused cake layered with caramel cream and topped with crunchy caramel shards.",
        weights: ["500 g", "1 kg", "2 kg"],
        imageUrl: b6,
        category: "birthday"
    },
    {
        name: "Redvalvet with white Cake",
        rating: 4.8,
        price: "350",
        description:
            "A tropical mango mousse cake with layers of sponge and fresh mango pulp, perfect for summer indulgence.",
        weights: ["500 g", "1 kg", "2 kg"],
        imageUrl: b7,
        category: "birthday"
    },
    {
        name: "Fruit cake",
        rating: 4.9,
        price: "400",
        description:
            "A creamy cheesecake topped with fresh blueberry compote, delivering a perfect balance of sweet and tart flavors.",
        weights: ["500 g", "1 kg", "2 kg"],
        imageUrl: b8,
        category: "birthday"
    },
    {
        name: "Couple cake",
        rating: 4.9,
        price:"350",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: w1,
        category: "wedding"
     },
     {
        name: "pink with white cake",
        rating: 4.9,
        price: "400",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: w2,
        category: "wedding"
     },
     {
        name: "Pink rose cake Cake",
        rating: 4.9,
        price: "500",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: w3,
        category: "wedding"
     },
     {
        name: "Gold with rose Cake",
        rating: 4.9,
        price: "300",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: w4,
        category: "wedding"
     },
     {
        name: "Two layer with rose Cake",
        rating: 4.9,
        price: "350",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: w5,
        category: "wedding"
     },
     {
        name: "Stylish Cake",
        rating: 4.9,
        price: "400",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: w6,
        category: "wedding"
     },
     {
        name: "Three layer Cake",
        rating: 4.9,
        price: "600",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: w7,
        category: "wedding"
     },
     {
        name: "Red flower Cake",
        rating: 4.9,
        price: "550",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: w8,
        category: "wedding"
     },
     {
        name: "New year Cake",
        rating: 4.9,
        price: "350",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl:se1 ,
        category: "seasonal"
     },
     {
        name: "Choco Cake",
        rating: 4.9,
        price: "400",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: se2,
        category: "seasonal"
     },
     {
        name: "white Cake",
        rating: 4.9,
        price: "350",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: se3,
        category: "seasonal"
     },
     {
        name: "Christmas Cake",
        rating: 4.9,
        price: "400",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: se4,
        category: "seasonal"
     },
     {
        name: "Dark Chocolate Cake",
        rating: 4.9,
        price: "550",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: se5,
        category: "seasonal"
     },
     {
        name: "Dark and Light choco Cake",
        rating: 4.9,
        price: "500",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: se6,
        category: "seasonal"
     },
     {
        name: "Christmas with white flavour Cake",
        rating: 4.9,
        price: "350",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: se7,
        category: "seasonal"
     },
     {
        name: "New year cake with chocolate Cake",
        rating: 4.9,
        price: "400",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: se8,
        category: "seasonal"
     },
     {
        name: "Princess Cake",
        rating: 4.9,
        price: "600",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: t1 ,
        category: "theme"
     },
     {
        name: "Chota bheem Cake",
        rating: 4.9,
        price: "550",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: t2,
        category: "theme"
     },
     {
        name: "Barbie Cake",
        rating: 4.9,
        price: "450",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: t3,
        category: "theme"
     },

     {
        name: "Spiderman Cake",
        rating: 4.9,
        price: "300",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: t4,
        category: "theme"
     },
     {
        name: "Doremon Cake",
        rating: 4.9,
        price: "400",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: t5,
        category: "theme"
     },
     {
        name: "small spiderman Cake",
        rating: 4.9,
        price: "350",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: t6,
        category: "theme"
     },
     {
        name: "Dora Cake",
        rating: 4.9,
        price: "500",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: t7,
        category: "theme"
     },
     {
        name: "Superman Cake",
        rating: 4.9,
        price: "550",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: t8,
        category: "theme"
     },
     {
        name: "Chocolate cup Cake",
        rating: 4.9,
        price: "80",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cup1,
        category: "sweetcup"
     },
     {
        name: "Lightpink cup Cake",
        rating: 4.9,
        price: "60",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cup2,
        category: "sweetcup"
     },
     {
        name: "Redvalvet cup Cake",
        rating: 4.9,
        price: "70",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cup3,
        category: "sweetcup"
     },
     {
        name: "Graps cup Cake",
        rating: 4.9,
        price: "90",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cup4,
        category: "sweetcup"
     },
     {
        name: "Dark chocolate cup Cake",
        rating: 4.9,
        price: "50",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cup5,
        category: "sweetcup"
     },
     {
        name: "Mango cup Cake",
        rating: 4.9,
        price: "60",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cup6,
        category: "sweetcup"
     },
     {
        name: "Rainbow cup Cake",
        rating: 4.9,
        price: "120",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cup7,
        category: "sweetcup"
     },
     {
        name: "Butterscotch with topping cup Cake",
        rating: 4.9,
        price: "100",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cup8,
        category: "sweetcup"
     },
     {
        name: "Strawberry pastry",
        rating: 4.9,
        price: "120",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: p1 ,
        category: "pastry"
     },
     {
        name: "Fruit pastry",
        rating: 4.9,
        price: "80",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: p2,
        category: "pastry"
     },
     {
        name: "Light Choco pastry",
        rating: 4.9,
        price: "70",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: p3,
        category: "pastry"
     },
     {
        name: "White pastry",
        rating: 4.9,
        price: "60",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: p4,
        category: "pastry"
     },
     {
        name: "Redvalvet pastry",
        rating: 4.9,
        price: "90",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: p5,
        category: "pastry"
     },
     {
        name: "Dark choco with flavour pastry",
        rating: 4.9,
        price: "60",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: p6,
        category: "pastry"
     },
     {
        name: "Rainbow  pastry",
        rating: 4.9,
        price: "140",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: p7,
        category: "pastry"
     },
     {
        name: "Dark choco pastry",
        rating: 4.9,
        price: "100",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: p8,
        category: "pastry"
     },
     {
        name: "Baby shower Cake",
        rating: 4.9,
        price: "500",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: baby1 ,
        category: "special"
     },
     {
        name: "Bride to be Cake",
        rating: 4.9,
        price: "550",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: bride ,
        category: "special"
     },
     {
        name: "Father's day Cake",
        rating: 4.9,
        price: "350",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: fa ,
        category: "special"
     },
     {
        name: "Mother's birthday Cake",
        rating: 4.9,
        price: "300",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: mom ,
        category: "special"
     },
     {
        name: "Teacher's day Cake",
        rating: 4.9,
        price: "300",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl:  te,
        category: "special"
     },
     {
        name: "Gym Lover Cake",
        rating: 4.9,
        price: "400",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: gym ,
        category: "special"
     },
     {
        name: "Yoga day Cake",
        rating: 4.9,
        price: "450",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: yoga ,
        category: "special"
     },
     {
        name: "Convocation day Cake",
        rating: 4.9,
        price: "350",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: gr ,
        category: "special"
     },
     {
        name: "Photo with whiteflavour Cake",
        rating: 4.9,
        price: "400",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cu1,
        category: "customized"
     },

     {
        name: "Car lover Cake",
        rating: 4.9,
        price: "500",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cu2,
        category: "customized"
     },
     {
        name: "Flower be unique Cake",
        rating: 4.9,
        price: "350",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cu3,
        category: "customized"
     },
     {
        name: "Selfie lover Cake",
        rating: 4.9,
        price: "500",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cu4,
        category: "customized"
     },
     {
        name: "Strowberry with topping Cake",
        rating: 4.9,
        price: "350",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cu5,
        category: "customized"
     },
     {
        name: "Grapsflavour with flower Cake",
        rating: 4.9,
        price: "400",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cu6,
        category: "customized"
     },
     {
        name: "Three layer with photo Cake",
        rating: 4.9,
        price: "500",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cu7,
        category: "customized"
     },
     {
        name: "Social media lover Cake",
        rating: 4.9,
        price: "400",
        description: "A grand multi-tier wedding cake with delicate floral decorations.",
        weights: ["2 kg", "5 kg", "10 kg"],
        imageUrl: cu8,
        category: "customized"
     },
     
    

];

export default cakeDetailsList;
