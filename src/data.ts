import { Story, Post, NotificationItem, SuggestedUser } from './types';

export const DEFAULT_STORIES: Story[] = [
  {
    id: 'your-story',
    name: 'Your Story',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdKfPMhHferax8E4UPhQ5-OQxIzt1tENUVK7D6u2GK8RPXQfx6TfEQ0Oke65GXe8a00xUQTbbXcvZr7M5jtnyDch9zNs1QeZgETExsN6nIBCN6OnuKQK26xH3qfaPDOy-Uc3OqGQ4NFAWNot7hXvSjM_8_7N89FJx9L-_B_bmuUDjKsvflBIwBE7XcV-xgk2mGQi0haopCUUZb-OnG-UL42WgPKCkoPH1dSLzuWs9ZbCx7kunVz7ZFFXEu3MTz7ElfXZtE05V9rCQ',
    viewed: false,
    isYourStory: true
  },
  {
    id: 'elena',
    name: 'Elena',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLJ-UnAFGy9O8Km-Jv4aCrC39aAjIQoKVxRl5uALUFAcd4SpswU3eBJXHDSUwK8sC42JqhM7Esf0aA6Pz2lGq04fNBI4B4sprawe7SQ_-LguGFZyp7lKB6jWvXvYZVlX41yTS4TN6NZSfjRw6_q8mJaka3M1GK4E_e9iQ3b_bZCDtm_IBFpMwwfdDpPOjKtUbm7vkxgEukBJ36Fkfogufg2kgGXJo0QuH_2sCSdOJW5yi4X_XaYwF784zDITMWE5BI_JZQ1njDQTM',
    viewed: false
  },
  {
    id: 'marcus',
    name: 'Marcus',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBU7rdRiahHqCSnVdGZErd5aH1FmKosC7po1lv93El_ohZLy3XJEWhw1TpWbki6tRmTnY8PDAR9Si7pNFEdDJwgY6E26AxPqptfGIBA-Jm-m843H4UceuiF9ot6csP8JEQ8vFuYnpnsy5isLFvAD1Zfl4ERWSwDXOGRxeN0GvdUBe3PnuR4hXjOKM6RA7dFF_c0GIt6JLPWirAWANeahGuuOBq-MtN6KTFUCw7je1pt1pqUJekj8_PHLxL7YJd2xOx0lqs_jVXE-Ks',
    viewed: true
  },
  {
    id: 'sarah',
    name: 'Sarah',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuW69zmvPa1hkmLHsmMQ00sSGPTUsVfhpVbXdm16TRM_RbuAuOc6IYw0GNU4xpq3AWbf4tfiqK8yhrnypYDuKSEka09SVVWitzR6JxLhTGRFqYC_BuAXCdlUq3N76mYkpO42GhKv9X3xe5kxIfP12mR-Uojf2WGNJHTQcslsLG65UQZn6yC-0l_9y1uRUrf2Pn6PnX5yYsRR5BCfr6jmugKmmivN6y4tawXDlG0rbJHtDSnSQNkzGopJwsR48TafQnRFVOTVmVJJ4',
    viewed: false
  }
];

export const DEFAULT_POSTS: Post[] = [
  {
    id: 'post-1',
    authorName: 'Julian Rivers',
    authorUsername: 'julian_rivers',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQa6o317fEUZmda3t_zRrH9rVcqsYosxLrkOeWRS0Q3HqbzyGsdqgICzOny5i2oHM5yKsC7Wnrt6TDpdfDjSDq5tWZN3HA4J-eTTSha8z3qi6dknXjMjSC9ucyOyfP3ewCG0tmLoi6vJ4YIa3DjpYPV9m0qoAWtamJw6ZlJCXAFgVWRAPrCQ55wjL6FHhgtSkzw0EK6d8iE2orRJyUauxj1RIa9QOrgbLDOgJkm5Vqc13I2cXGaCoBpJ624hAkQ-6AnBxtv3TWt9U',
    timeAgo: '2 hours ago',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7jeStaCqECpwWACanmoioR6OLecTfE26fQP6fu32mt8JUExkp49jnL4Tm7JyLnjjTU8gVlXSpTdIJc14W0MOuz2vT9ghTFZvxqtV0UYTCInH1Fb3IhymQqOP4Ru7RLcGT1WqiQA2yJpthGgcm21AMLeURrAzUNhabDzYY5DzTfpHuUPTxqct3FkHFbQqiZ6roXAFIQcPxXTnDvLX7D69snw0CyfukKBndO9gfy4tlcVziNJ5VR4yFZtjI5z_-ST7Qem63rfzfR8o',
    likes: 1200,
    commentsCount: 84,
    commentsList: [
      { id: 'c1', username: 'sarah_k', text: 'Stunning view! Which trail did you take?', time: '1h ago' },
      { id: 'c2', username: 'elena_r', text: 'This looks so refreshing. I need to hike soon!', time: '45m ago' },
      { id: 'c3', username: 'marcus_j', text: 'Incredible lighting! Golden hour magic.', time: '10m ago' }
    ],
    caption: 'Finding peace in the high altitudes this weekend. Nature always has a way of resetting the soul. 🏔️✨',
    hasLiked: false,
    aspectRatio: 'aspect-square'
  },
  {
    id: 'post-2',
    authorName: 'Aria Chen',
    authorUsername: 'aria_designs',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkNHUIbIrcC5K-SFUjG1EPENzmajJn-5htywZq9urzT8bmMrNzCNC2ohmVgF_sOMXTLCKnk8QvoIijWFxx_UpUMZF8j2p9OfDz1KJoBcy6UlogmllX6B3jkZjg0wZzPWO1gL6Fv_Wi6_zvtcxkIaLgXsySq-P-lkE-Cj8h2f8w48bE5Fg2dDZmTDQfGeR-0TrWN8yRA5oXv2RjGv2c2aUmly5-YFkN1Off8DgpgBdBkyxW91kcfNdFM5VVDdXIA6xzg2346CWj6fw',
    timeAgo: '5 hours ago',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDj78PC2dfiZqRLNd6VSCvAYTT1sL5PJlFLN7pZ_JvmN917mPO8Ygdj-2HiQ0LTHt42DqsXxmw4zeMZM6YK0-gxaHyI5oy1Wf0tyu7PxZZ8H-wOrc6VHdxOQVnpHjIxUHGad3H4itZigVb8nzEBWLvdiOFa1rcsQyxQViFBR-LCdOVeuMn7WrBI5Wvvvq82MJWeE4cZdsK-X9TrOjgsCFPM0u1yI9CdIELXjvTf0sEs4BiUQ_1_Luf83KfWmyFzkIjxZARA5AcWxgM',
    likes: 2400,
    commentsCount: 156,
    commentsList: [
      { id: 'c4', username: 'alex_creates', text: 'Clean shot, loving the minimal setups.', time: '4h ago' },
      { id: 'c5', username: 'tom_rivers', text: 'Succulent looks perfect there. Coffee is life ☕', time: '3h ago' }
    ],
    caption: "Monday morning essentials. Ready to dive into some new brand identity projects today. What's on your desk? ☕️💻",
    hasLiked: false,
    aspectRatio: 'aspect-[4/5]'
  }
];

export const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'ntf-1',
    type: 'like',
    user: {
      name: 'Sarah',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqtqxYf714UmYucrOtoxVkFDTM8TYC6wsaSsHTdItZ4zacQbl0T26We9wnB-OwTDp5NSiyWW7TBcFW13Al9yb-pr0tdi6cskBohyGmeJJng91VDC1HS02mL5nU8YK4LtvFBhdTVzPRcanqbe2rOps-k4yNPPs6mPr5sGFyi8uxq2r6UUd_-9tKmMB7x89uhmrJNRdjlIc-wQ0_kNRM33E8bP0p9HiEJqzYbh6NdsHIfQNz8iYmIn1uNDFkcj5sR5lMTqD-ITw_jkE'
    },
    details: 'liked your photo',
    time: '2m ago',
    postImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDifFazRVRf93wYg-1jPd4AVh4xyVmdttaVV2SOp4EqNXuqbr1f2CNTdFXoUUEXtfFIMKAinqH6xWozxFbLbsCapHWv_oT1Xt5PnF7zRFqejPOHkJ3koyW1UgIA2jqFi3BhocRMP2lfMjw4IuYaw-9W8lsJmKayT3I8i_trNlFagYCTp4zigTtXtlZqGr4LFqWyIZdpeWMvqVdb32svJeNkJ9T80fixvmtPwzrhU5r5fWoxFDR73-HdioZOUdww1Zb-Unv4QRzUTyU',
    isRead: false
  },
  {
    id: 'ntf-2',
    type: 'follow',
    user: {
      name: 'Alex',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQPH4ogolVbmXwKp56ppwBFBOAz47QDKveevs5ACyJ--tLgfMHBEwldMOoR-xbRRJPWQ5L-OAITuOKyUROeIGn52uavtSNvZ2SP9Ceh4-nCT4jUkonqQ-4KdMF3BXXk1-PXk3A2NFDEHNs4lKlSy2y23t07KvAGBbLTYcg1uwl4G9JWjp-oqYQ5tAf0bVphIY3f71lvODbwFYPZPuqnXbj28RiEUG2nhs2rjnaIVJ9_nm_jdGvOYqrXGpTS7DrQy9IkoyObX3m3Jo'
    },
    details: 'started following you',
    time: '15m ago',
    isRead: false,
    following: false
  },
  {
    id: 'ntf-3',
    type: 'mention',
    user: {
      name: 'Maya',
      avatar: '',
      initial: 'M'
    },
    details: 'mentioned you in a comment: "This is exactly what I was talking about! @you"',
    time: '1h ago',
    isRead: false
  },
  {
    id: 'ntf-4',
    type: 'like_comment',
    user: {
      name: 'Jordan',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_PxV-hdN7O4FhNEfvb0goq8OGn-FMz_GRfKcc_Yeph36qa1RK604HkK5YytF5uPVhwJu0IvFgIpOIF6YA1iOkM0-8CwIC2cNXfh0P9lw8dBzIGXmq1efwhgIFCSsKTsBymf3T8L9URMZHXk1QX-ciBfDiQL-w7YvOxDtR8NsQeO5_DP0T5E0AQNNVIdlNQLZVJkZ-E7s7Msm1LugbQU-i3ey4WWKxfq8xy0owp00Sz_WjcmaTDUo0FeVw3BYy9XcwGxi_uq4Otdc'
    },
    details: 'liked your comment: "Great perspective!"',
    time: '23h ago',
    isRead: true
  }
];

export const DEFAULT_SUGGESTED_USERS: SuggestedUser[] = [
  {
    id: 'sug-1',
    name: 'Tom Rivers',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOQGno5E6IZsZAH9jRW1aflGtrICAKFnHFerHtbqvxwNnN824yXQfg2Hm-RyCDZz8BJeB64nCqbJJxX7WaaC8W0jG_Xi5xjSHdCAy8uzTQBV9_DStl5Q5XV7dvAfnAM7KLUrAClg2RPBb7MryzwJ_n-9QlcjmYSCq6MCFa9Z1lAFbX6Lyh6EVkLJ49tb5jy8bMlNW2P6Vy9i83f8qr2Owq3Gq8Kyc7lHM8gQLDY6s6wc0CEsrhxbv5jaNeTIrvsg29LWuNnkyCtP4',
    connected: false
  },
  {
    id: 'sug-2',
    name: 'Elena Rossi',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA34Bh9RxyYMB7wtKn4wtt8jn30NCFprpQb55FGeyGgC6PqLbz_jjf1u4yQ8cLzvkKLHNvqjY61T1UqynTL6ckpMjlBTCO-XVV0CB51OU1sb-QqgWGZFl_mZrTorl66AFBsaTG88FnL7M1FpyN4Rg8SoJwt2gsFXf2rvEHXs9qoSvV0sWbL7CUJ4pC3hWpowa5xnr6zQxbvbqd7PZd0sGNlI6AOFK5qv2NleSOGGjnNRa0ZVxCVve8ntvf4vpzx5VQ9yLIM-H6BB14',
    connected: false
  },
  {
    id: 'sug-3',
    name: 'Lucas Kim',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTVcf3snF5VRXf9RA5B1wIdNqx3t7rCnrZ0ocxVA40H7YukdcyhR5iXr19NH7LUfg4zdaIjebLrI8Slhk9IhgrGtq4x0pl9apbh1meB_oC7vUtgc4t_taEvdWXpNv7r8y7sgLLkp1qhw0nZ6XWEVSP681vDO5hTvtvV2a17XnVrJTBgekl4Vp4JsQpQT2fzx1AlCZyAlDGXjD4Bm2hYuf0U_N4r5QREUiqqN86QxsB0nEpr4TzwzFNSlfCYQRbVrhAwRgt1KS220A',
    connected: false
  }
];

export const PROFILE_INFO = {
  name: 'Alex Rivera',
  username: 'alex_creates',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2KXTyD3vWnD_Sww0b6xfiQNezD-oZ1EQe2p98IYPL-M6xzSnOH7hrabC2uPB_JN_k613MsnEBn9nhy9ZmwrxKWT6j824xRuiq1Y7Cqkb5RRtWTNreFSbWoQKFDKGfZhpEzoA-pitkhBlWZIfIoxrZmG7a4Ig7i_U0DaVd8INf44t6JXYRj1VWUD2TIbPDM5kuXU2eapabcILyCuXvfRllfG8bSK0ADmZJQGn5i2XwGftNByWx2uqRsnUBDfW-kf7skpfPn28IKIY',
  bio: 'Digital Artist & Visual Storyteller. Exploring the intersection of light and technology. 📍 Based in New York.',
  website: 'alexrivera.studio',
  postsCount: 128,
  followersCount: '12.4k',
  followingCount: 452
};

export const BENTO_PHOTOS = [
  {
    id: 'b-1',
    title: 'Artistic Photo',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBT-X-1brHRcpVdOxFvh_vCCyxPBeQ7gHLy7l8cdPWrCUtyWeUZmbaJJ-q1lbHoMUIkH4nLmMz3Psu2sp2BrqvIlebPmlWpQbgsa4fWQ4RYLBpyPmhPnpemRvmfaX1sQiIQpkBGDrmVm2MgYeMgKy2f0jCqlFJ90U-R323Y_pkVgB1iO6A_aQOIvq3gkD1kBrma3wKw_qjvotrCd3EqjYVDzWjrFFQkKHLUwzIVtzBgVKrbig9X9x23gBmZtcDnjYMXJ3lXS8EkwXw',
    likes: '1.2k',
    gridSpan: 'row-span-2 aspect-[3/4] md:aspect-[3/4]'
  },
  {
    id: 'b-2',
    title: 'Nature',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2V9A_K3GhIbwNe7bLQhlfMQoUeg08XhEw15YhYE0G-YXly50UExfa2WqLjmu2cU69oTMI2D-SWBt3alWg2KNz_Tv70G_3tFgVHHLpfOxuI0QSYesxwstC501Qx4t53DDPMGAtJK3tCNb85vEUT0noYWjOLJqhL4QmzLYepDh5BRUAAAPAZ9yNHB5sRdoi2JVrCEqtjeyiEnyjO8twBiWxUcOYWv8Hvt39uh4FUIQ6qiETkVfdvwtJfNMy29u-TzAwa4sRBWj4ZH8',
    likes: '843',
    gridSpan: 'aspect-square'
  },
  {
    id: 'b-3',
    title: 'Travel',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9kMe8U8J8Zi69U7bjtPI4wUC9OSdQXxxBko9IWkAT9YspHTBYmwyGM7w2i6e18CRLpzcTV3XhiNooScQ6Y396MGnDdtBKGIAzP1nHGfRxSQE8AkJk67HtWpIDXFDp4e5qwzFcCyDcsmlDbsNbRPS1MaYdnt1QIqaurtSQBDDsBfHKqKvU3kKB5zvZT3PufbsV00qDOtl6r9YhnoOTGwedXMEaQ555y78Tm5UYQld0HjtPwWre6JMVaLvOzjjhoQ1XS5M50JTPUTA',
    likes: '2.1k',
    gridSpan: 'aspect-square'
  },
  {
    id: 'b-4',
    title: 'Minimalist',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGBccovbl3hrXvWp8G-rwwcDRFqpKX97NISKjy_1px3tR-VNZbPqpRGn88VO79l4iEQHYq_8x0Cu3RHpkTBtnIAlNisIhUwe__XmLCDJI1vVYLUjX78sj_rHSfyaoxrDYRuLT8KXm3-5C3GLPQCNlyfS-jqKXprZR68ejERZoNsTF0B2rD_aR1q9ocnV0Z3dxTRPGA2UeetoPJrOUgvshs8YgJhmL6nSputLSBXVd-4w6ywucI0zRQiqpHdTDyfyCp2XjwuoXnBOo',
    likes: '3.4k',
    gridSpan: 'col-span-2 aspect-video'
  },
  {
    id: 'b-5',
    title: 'Digital',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCcZTW7y9E6YrKGOvTgQ0FhuQyDY2XsguWPn48ABiESsepFqLc7oPADHFAvCJZ1hHL6c5LvezZb05I-LSX-WIW7qhCKRSCV9Lnu1NqvXy_60-HTraD8Aj_XFD48qMxGP_O5EjRwANlT1tk-_Qqlv0q0Wf0cDJlt59SPYsxDlzJoHFPZuxZdB9JFay6ckiuuPA4vzUyfJfjzSTtIcd2veYJZ2hMS7ygHJyqOPSMzgN0EkQU2R9k_KA9YazoJsEveuAoKGi9eIVI5vI',
    likes: '950',
    gridSpan: 'aspect-square'
  },
  {
    id: 'b-6',
    title: 'Mountain Lake',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcNE9uh00Bv2x9uFt5CIX_il9ySdDiLBZDppbUmTpjb_AEVtxlHWJ5DpJ1VVU_JVSubHJr4IF7-5icAC_rIqEUHbuWOf6w4CSst_ixoe6WmsxNlAknt9ruEXsD1d7obFRPBsq-WCIbYw6Y5OiWPnHTomB9iIeS0GeThDtEVlYDfQCyne50-UYG2NRfzewP8PEQyr7BY8mIVf1_w6PYuY-vzq3NBsUP1mW_uoYFQQpiP3Y5vHna5Sx6-wXq8MZO_lskpLEjpDYICfQ',
    likes: '1.5k',
    gridSpan: 'aspect-square'
  }
];
