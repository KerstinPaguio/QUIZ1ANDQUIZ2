const clothingSizes = ['XS', 'S', 'M', 'L', 'XL', '2XL'];

const products = [
  {
    id: 'slim-fit-short-sleeve-top',
    name: 'Slim-Fit Short-Sleeve Top',
    category: 'Tops',
    price: 1490,
    currency: 'PHP',
    description:
      'A second-skin essential in a soft, sculpting fabric. Lightweight, breathable, and made to move with you.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Black',
        swatch: '#252326',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/17.png?v=1786284803',
      },
      {
        name: 'Off White',
        swatch: '#eee8df',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/18.png?v=1786284803',
      },
      {
        name: 'Brown',
        swatch: '#806452',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/16_d84f8c0f-993a-444a-b79a-8f10a93c848b.png?v=1786284803',
      },
    ],
  },
  {
    id: 'afterdark-1996-long-sleeve-top',
    name: 'Afterdark 1996 Long-Sleeve Top',
    category: 'Tops',
    price: 1590,
    currency: 'PHP',
    description:
      'A graphic long-sleeve staple with an easy everyday fit and a little after-dark attitude.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Rosé',
        swatch: '#c98296',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/Afterdark1996Long-SleeveTop-Rose-Front.png?v=1792384827',
      },
      {
        name: 'Black',
        swatch: '#252326',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/Afterdark1996Long-SleeveTop-Black-Front.png?v=1792384883',
      },
      {
        name: 'Off White',
        swatch: '#eee8df',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/Afterdark1996Long-SleeveTop-OffWhite-Front.png?v=1792384602',
      },
      {
        name: 'Pale Yellow',
        swatch: '#e5d78d',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/Afterdark1996Long-SleeveTop-Lime-Front.png?v=1792384655',
      },
      {
        name: 'Light Blue',
        swatch: '#a9c5d8',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/Afterdark1996Long-SleeveTop-LightBlue-Front.png?v=1792384783',
      },
    ],
  },
  {
    id: 'covert-cap',
    name: 'Covert Cap',
    category: 'Accessories',
    price: 1190,
    currency: 'PHP',
    description:
      'A low-key everyday cap with an embroidered Charlotte Folk mark and an adjustable fit.',
    sizes: ['One Size'],
    colors: [
      {
        name: 'Navy',
        swatch: '#243650',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/CFLOGOCAPNAVYBLUESIDE.png?v=1767645209',
      },
      {
        name: 'Brown',
        swatch: '#806452',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/CFLOGOCAPBROWNSIDE.png?v=1767645209',
      },
      {
        name: 'Black',
        swatch: '#252326',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/CFLOGOCAPBLACKSIDE.png?v=1767645209',
      },
      {
        name: 'Maroon',
        swatch: '#813b4d',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/CFLOGOCAPREDSIDE.png?v=1767645209',
      },
      {
        name: 'Green',
        swatch: '#65765c',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/CFLOGOCAPGREENSIDE_79ab820c-e1cf-4fda-bde5-583c87b3682f.png?v=1766204066',
      },
    ],
  },
  {
    id: 'off-duty-joggers',
    name: 'Off-Duty Joggers',
    category: 'Bottoms',
    price: 2390,
    currency: 'PHP',
    description:
      'Relaxed joggers made for days on the move, with a comfortable everyday shape.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Navy Blue',
        swatch: '#283b55',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/OffDutyJoggersNavyBlue.png?v=1794219542',
      },
      {
        name: 'Brown',
        swatch: '#806452',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/OffDutyJoggersBrown.png?v=1794219557',
      },
    ],
  },
  {
    id: 'off-duty-neck-sweater',
    name: 'Off-Duty Neck Sweater',
    category: 'Knitwear',
    price: 3990,
    currency: 'PHP',
    description:
      'A soft, easy sweater with a clean neckline and relaxed off-duty feel.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Light Blue',
        swatch: '#a9c5d8',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/OffDutyNeckSweaterLightBlue_240eec58-92b6-4189-b575-cd7edcd89f52.png?v=1794219583',
      },
      {
        name: 'Mint Green',
        swatch: '#bdd2c1',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/OffDutyNeckSweaterMintGreen.png?v=1794219609',
      },
    ],
  },
  {
    id: 'off-duty-track-pants',
    name: 'Off-Duty Track Pants',
    category: 'Bottoms',
    price: 2290,
    currency: 'PHP',
    description:
      'Sport-inspired track pants with a laid-back silhouette for everyday wear.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Red Noir',
        swatch: '#813b4d',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/OffDutyTrackPantsRedNoir.png?v=1794219881',
      },
      {
        name: 'Shadow White',
        swatch: '#eee8df',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/Off_Duty_Track_Pants_Shadow_White.png?v=1794219897',
      },
    ],
  },
  {
    id: 'afterdark-double-zip-hoodie',
    name: 'Afterdark Double-Zip Hoodie',
    category: 'Hoodies',
    price: 2890,
    currency: 'PHP',
    description:
      'A double-zip layer with an easy shape and bold color options for cooler days.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Cobalt Blue',
        swatch: '#4265a3',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/BlueCharlotteFolkZip-UpHoodie_b0b8712f-235b-48ec-b146-c9d7d753190d.png?v=1792605543',
      },
      {
        name: 'Cerise Pink',
        swatch: '#d3678b',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/AfterdarkDoubleZipHoodie-CerisePink.png?v=1792387924',
      },
      {
        name: 'Charcoal',
        swatch: '#4b4a4e',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/AfterdarkDoubleZipHoodie-Charcoal.png?v=1792387924',
      },
    ],
  },
  {
    id: 'afterdark-jogger-pants',
    name: 'Afterdark Jogger Pants',
    category: 'Bottoms',
    price: 2250,
    currency: 'PHP',
    description:
      'A comfortable jogger silhouette with a graphic streetwear edge.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Cobalt Blue',
        swatch: '#4265a3',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/AfterdarkJoggerPants-CobaltBlue.png?v=1792386908',
      },
      {
        name: 'Cerise Pink',
        swatch: '#d3678b',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/AfterdarkJoggerPants-CerisePink.png?v=1792386908',
      },
      {
        name: 'Charcoal',
        swatch: '#4b4a4e',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/AfterdarkJoggerPants-Charcoal.png?v=1792386908',
      },
    ],
  },
  {
    id: 'afterdark-camou-shorts',
    name: 'Afterdark Camou Shorts',
    category: 'Shorts',
    price: 1490,
    currency: 'PHP',
    description:
      'Utility-inspired camou shorts designed to bring an easy edge to casual days.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Army Green',
        swatch: '#69785d',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/AfterdarkCamouShortsArmyGreen.png?v=1792327324',
      },
      {
        name: 'Army Blue',
        swatch: '#63778b',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/AfterdarkCamouShortsArmyBlue.png?v=1792327773',
      },
    ],
  },
  {
    id: 'afterdark-camou-mini-skirt',
    name: 'Afterdark Camou Mini Skirt',
    category: 'Skirts',
    price: 1590,
    currency: 'PHP',
    description:
      'A camou mini skirt with a playful silhouette and an easy everyday attitude.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'Army Blue',
        swatch: '#63778b',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/AfterdarkCamouMiniSkirt-ArmyBlue-Front.png?v=1792389869',
      },
      {
        name: 'Army Green',
        swatch: '#69785d',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/AfterdarkCamouMiniSkirt-ArmyGreen-Front.png?v=1792389895',
      },
    ],
  },
  {
    id: 'underground-wool-jacket',
    name: 'UNDERGROUND Wool Jacket',
    category: 'Outerwear',
    price: 3996,
    currency: 'PHP',
    description:
      'A textured wool-blend jacket with an easy, throw-on shape for layering.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'One color',
        swatch: '#c9c1bb',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/UNDERGROUNDWoolJacket-front.jpg?v=1754034970',
      },
    ],
  },
  {
    id: 'off-duty-motion-bra',
    name: 'Off-Duty Motion Bra',
    category: 'Activewear',
    price: 990,
    currency: 'PHP',
    description:
      'A lightweight movement essential designed for a comfortable, close fit.',
    sizes: clothingSizes,
    colors: [
      {
        name: 'One color',
        swatch: '#ded3cd',
        image:
          'https://cdn.shopify.com/s/files/1/0527/5805/3051/files/OffDutyMotionBra_33386a9c-f0b2-4411-a4d9-d6d82457d42a.png?v=1794218979',
      },
    ],
  },
];

export default products;
