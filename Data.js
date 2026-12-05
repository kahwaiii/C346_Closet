const datasource = [
    {
        data: [
            {
                id: '1',
                key: 'FlowerMardi Jardin T-Shirt',
                brand: 'Mardi Mercredi',
                colour: 'Black',
                occasion: 'Casual',
                price: 60,
                worn: 0,
                favourite: false,
                image: 'https://d2cva83hdk3bwc.cloudfront.net/mardi-mercredi-tshirt-flowermardi-black-pink-1.jpg'
            },
            {
                id: '2',
                key: 'UNIQLO POP MART DIMOO WORLD UT',
                brand: 'Uniqlo',
                colour: 'Cream',
                occasion: 'Casual',
                price: 29.90,
                worn: 5,
                favourite: false,
                image: 'https://zula.sg/wp-content/uploads/2024/04/uniqlo-pop-mart-dimoo-world-1-690x460.png'
            }
        ],
        title: 'Tops',
        bgcolor: '#D8BFA5',
        icon: 'shirt'
    },
    {
        data: [
            {
                id: '3',
                key: 'Wide Leg Jeans',
                brand: 'Howluk',
                colour: 'Blue',
                occasion: 'Casual',
                price: 49.90,
                worn: 3,
                favourite: false,
                image: 'https://cdn-thumbnail.mamilove.com.tw/LahboBDKLgYUh-V6eohgeGqIDNw=/1000x0/https://images.mamilove.com.tw/items/9940d4fa-f9ec-11f0-9fd5-fe6c0b520b60.jpg'
            },
            {
                id: '4',
                key: 'Wide Leg Jeans',
                brand: 'Howluk',
                colour: 'Black',
                occasion: 'Casual',
                price: 49.90,
                worn: 3,
                favourite: true,
                image: 'https://down-id.img.susercontent.com/file/id-11134207-7rbk3-m7c25afkdyjk04'
            }
        ],
        title: 'Bottoms',
        bgcolor: '#C4CCD8',
        icon: 'layer-group'
    },
    {
        data: [
            {
                id: '5',
                key: 'Floral Midi Dress',
                brand: 'Love Bonito',
                colour: 'Pink',
                occasion: 'Formal',
                price: 89.90,
                worn: 2,
                favourite: false,
                image:'dress1.jpg'
            }
        ],
        title: 'Dresses',
        bgcolor: '#E6C5CE',
        icon: 'person-dress'
    },
    {
        data: [
            {
                id: '6',
                key: 'Nike Dunk Low Premium',
                brand: 'NIKE',
                colour: 'Multicolor',
                occasion: 'Both',
                price: 219,
                worn: 10,
                favourite: true,
                image: 'https://tse2.mm.bing.net/th/id/OIP.WcKhoLHiKP7PYB4D62lHqwHaFL?r=0&rs=1&pid=ImgDetMain&o=7&rm=3'
            }
        ],
        title: 'Shoes',
        bgcolor: '#D1DCC5',
        icon: 'shoe-prints'
    }
];

const localImages = {
    'dress1.jpg': require('./image/dress1.jpg')
};
const savedOutfits = [];
export {datasource, localImages, savedOutfits};