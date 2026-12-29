/** Name, title, star and the rotating equations. */
export const header = (theme) => `<text x="40" y="92" font-size="48" font-weight="700" fill="${theme.text}">R E D 1 <tspan fill-opacity="0.7" font-size="28">(Redouan)</tspan></text><text x="40" y="131" font-size="22" fill="${theme.muted}">Mathematician &amp; Software Engineer, Casablanca</text><defs><linearGradient id="fl" gradientUnits="userSpaceOnUse" x1="630" y1="0" x2="770" y2="0"><stop offset="0" stop-color="${theme.star}"/><stop offset="0.35" stop-color="${theme.star}"/><stop offset="0.5" stop-color="${theme.highlight}"/><stop offset="0.65" stop-color="${theme.star}"/><stop offset="1" stop-color="${theme.star}"/></linearGradient></defs><path d="M700.0 38.0 L741.1 164.6 L633.4 86.4 L766.6 86.4 L658.9 164.6 Z" fill="none" stroke="url(#fl)" stroke-width="7" pathLength="100" stroke-dasharray="100 100"><animate attributeName="stroke-dashoffset" values="100;0;0" keyTimes="0;0.4;1" dur="7s" repeatCount="indefinite"/></path><g transform="translate(120,0)"><clipPath id="type0"><rect x="40" y="145" width="520" height="42"><animate attributeName="width" values="0;520;520" keyTimes="0;0.1;1" dur="15s" repeatCount="indefinite"/></rect></clipPath><g opacity="1" clip-path="url(#type0)"><animate attributeName="opacity" calcMode="discrete" values="1;0" keyTimes="0;0.3333" dur="15s" repeatCount="indefinite"/><text x="40" y="175" font-family="Cambria Math,STIX Two Math,DejaVu Serif,serif" font-size="26" fill="${theme.text}"><tspan font-style="italic">e</tspan><tspan dy="-9" font-size="15" font-style="italic">iπ</tspan><tspan dy="9"> + 1 = 0</tspan></text></g><clipPath id="type1"><rect x="40" y="145" width="520" height="42"><animate attributeName="width" values="0;0;520;520" keyTimes="0;0.3333;0.4333;1" dur="15s" repeatCount="indefinite"/></rect></clipPath><g opacity="0" clip-path="url(#type1)"><animate attributeName="opacity" calcMode="discrete" values="0;1;0" keyTimes="0;0.3333;0.6667" dur="15s" repeatCount="indefinite"/><text x="40" y="175" font-family="Cambria Math,STIX Two Math,DejaVu Serif,serif" font-size="26" fill="${theme.text}">1 + 1/4 + 1/9 + 1/16 + … = π<tspan dy="-9" font-size="15">2</tspan><tspan dy="9">/6</tspan></text></g><clipPath id="type2"><rect x="40" y="145" width="520" height="42"><animate attributeName="width" values="0;0;520;520" keyTimes="0;0.6667;0.7667;1" dur="15s" repeatCount="indefinite"/></rect></clipPath><g opacity="0" clip-path="url(#type2)"><animate attributeName="opacity" calcMode="discrete" values="0;1" keyTimes="0;0.6667" dur="15s" repeatCount="indefinite"/><text x="40" y="173" font-family="SFMono-Regular,Consolas,Menlo,monospace" font-size="19" fill="${theme.muted}"><tspan fill="${theme.keyword}">while</tspan> (alive) { <tspan fill="${theme.text}">prove</tspan>(); <tspan fill="${theme.text}">build</tspan>(); }</text></g></g>`;

/** Website, Discord and X handles with their icons. */
export const socialLinks = (theme) => `<path d="M40 204H800" stroke="${theme.border}"/><text x="68" y="237" text-anchor="start" font-size="20" fill="${theme.text}">red1gr.dev</text><text x="350" y="237" text-anchor="start" font-size="20" fill="${theme.text}">@red1gr</text><text x="648" y="237" text-anchor="start" font-size="20" fill="${theme.text}">@red1gr_dev</text><g fill="none" stroke="${theme.text}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><circle cx="49" cy="231" r="9"/><ellipse cx="49" cy="231" rx="4" ry="9"/><path d="M40 231H58"/></g><g transform="translate(320 220) scale(0.115)" fill="none"><path stroke="${theme.text}" stroke-linecap="round" stroke-linejoin="round" stroke-width="12" d="m68 138-8 16c-10.19-4.246-20.742-8.492-31.96-15.8-3.912-2.549-6.284-6.88-6.378-11.548-.488-23.964 5.134-48.056 19.369-73.528 1.863-3.334 4.967-5.778 8.567-7.056C58.186 43.02 64.016 40.664 74 39l6 11s6-2 16-2 16 2 16 2l6-11c9.984 1.664 15.814 4.02 24.402 7.068 3.6 1.278 6.704 3.722 8.567 7.056 14.235 25.472 19.857 49.564 19.37 73.528-.095 4.668-2.467 8.999-6.379 11.548-11.218 7.308-21.769 11.554-31.96 15.8l-8-16m-68-8s20 10 40 10 40-10 40-10"/><ellipse cx="71" cy="101" fill="${theme.text}" rx="13" ry="15"/><ellipse cx="121" cy="101" fill="${theme.text}" rx="13" ry="15"/></g><g transform="translate(620 221) scale(0.015385)"><g transform="translate(0.000000,1304.000000) scale(0.100000,-0.100000)"
fill="${theme.text}" stroke="none">
<path d="M6295 11783 c-242 -8 -559 -45 -840 -99 -555 -107 -1192 -354 -1669
-647 -348 -213 -524 -344 -833 -620 -366 -326 -746 -791 -992 -1212 -394 -674
-613 -1333 -708 -2132 -22 -189 -25 -904 -5 -1078 82 -693 228 -1218 490
-1759 385 -794 897 -1418 1597 -1946 262 -198 465 -324 780 -485 566 -288
1121 -454 1800 -537 169 -20 233 -23 575 -23 307 0 417 4 545 18 497 57 1005
182 1425 349 251 101 658 311 875 451 331 215 613 444 895 727 590 590 997
1249 1276 2065 120 349 195 713 241 1170 21 205 24 754 5 940 -58 578 -156
991 -359 1505 -308 779 -819 1492 -1478 2058 -348 300 -817 599 -1215 777
-547 245 -1061 387 -1620 450 -144 16 -535 36 -635 33 -33 -1 -100 -3 -150 -5z
m-1029 -2141 c6 -4 89 -115 186 -247 96 -132 310 -424 474 -650 165 -225 327
-448 361 -495 34 -47 104 -141 155 -210 51 -69 134 -183 186 -255 51 -71 97
-130 102 -130 8 0 156 171 439 509 36 44 107 127 156 185 50 58 149 176 220
261 121 144 314 373 692 817 85 100 166 192 180 203 25 19 38 20 529 20 277 0
504 -2 504 -5 0 -3 -98 -121 -217 -263 -120 -142 -250 -296 -289 -342 -91
-108 -558 -660 -719 -850 -67 -80 -187 -222 -266 -316 -540 -643 -676 -804
-711 -840 l-40 -42 35 -48 c63 -90 500 -688 572 -784 39 -52 139 -189 223
-305 83 -115 267 -367 408 -560 140 -192 333 -456 426 -585 94 -129 233 -318
308 -420 75 -102 199 -270 275 -375 77 -104 191 -261 254 -348 64 -88 122
-168 130 -178 13 -19 -6 -19 -1023 -19 -974 0 -1037 1 -1052 18 -8 9 -84 112
-168 227 -84 116 -245 336 -359 490 -114 154 -298 403 -410 554 -437 591 -657
886 -665 889 -10 3 -171 -185 -882 -1028 -208 -247 -648 -767 -852 -1007
l-121 -143 -514 0 c-282 0 -513 3 -513 6 0 3 28 38 63 78 67 78 293 345 483
572 186 221 467 554 599 708 66 78 178 211 250 296 71 85 181 216 245 290 63
74 147 173 187 220 76 91 195 232 383 455 65 77 135 158 154 179 20 22 36 42
36 45 0 2 -9 14 -19 25 -11 12 -120 157 -243 322 -123 166 -272 368 -333 450
-60 81 -207 279 -325 440 -376 511 -561 762 -703 952 -76 101 -203 273 -282
382 -79 108 -206 280 -282 382 -199 266 -326 437 -342 459 -13 19 6 19 1045
19 583 0 1064 -4 1070 -8z"/>
<path d="M4360 9033 c0 -3 37 -56 83 -117 46 -61 133 -178 192 -261 60 -82
202 -274 315 -427 113 -152 315 -426 450 -608 135 -183 317 -430 405 -549 89
-119 220 -297 293 -396 229 -313 458 -623 631 -855 168 -225 301 -405 694
-940 116 -157 267 -361 337 -455 69 -93 166 -223 213 -287 62 -85 93 -119 109
-120 29 -3 538 -4 538 -1 0 4 -338 470 -477 658 -77 105 -201 273 -275 375
-165 228 -284 391 -492 675 -89 120 -249 340 -356 487 -107 147 -271 372 -364
500 -94 128 -231 316 -306 418 -75 102 -199 271 -275 375 -256 352 -670 919
-741 1015 -38 52 -123 169 -189 260 -65 91 -136 186 -158 213 l-39 47 -294 0
c-162 0 -294 -3 -294 -7z"/>
</g></g>`;
