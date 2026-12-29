
let id = [ 0 , 1 , 2 , 3 , 4 , 5 , 6 , 7, 8, 9, 10, 11 ,12 ,13 ,14, 15, 16, 17]

const kitablar = ["Əli və Nino", "Qürur və Qərəz", "1984", "Cinayət və Cəza", "Səfillər", "Balaca Şahzadə", "Kimyagər", "Böyük Getsbi", "Dəli Kür", "Qətl Günü", "Şerlok Holmsun Macəraları", "Yüz İlin Tənhalığı", "Sapiens", "Kürk Mantolu Madonna", "Bülbülü Öldürmək", "Şantaj", "Uğultulu Təpələr", "Qoca və Dəniz"];
const nesrTarixleri = [1937, 1813, 1949, 1866, 1862, 1943, 1988, 1925, 1962, 1987, 1892, 1967, 2011, 1943, 1960, 2020, 1847, 1952];
const yazarlar = ["Qurban Səid", "Ceyn Ostin", "Corc Oruell", "Fyodor Dostoyevski", "Viktor Hüqo", "Antuan de Sent-Ekzüperi", "Paulo Koelyo", "Frensis Skott Fitscerald", "İsmayıl Şıxlı", "Yusif Səmədoğlu", "Artur Konan Doyl", "Qabriel Qarsia Markes", "Yuval Noah Harari", "Sabahattin Ali", "Harper Li", "Elxan Elatlı", "Emili Bronte", "Ernest Heminquey"];
const sekiller = ["img/img0.jpg", "img/img1.jpg", "img/img2.jpg", "img/img3.jpg", "img/img4.jpg", "img/img5.jpg", "img/img6.jpg", "img/img7.jpg", "img/img8.jpg", "img/img9.jpg", "img/img10.jpg", "img/img11.jpg", "img/img12.jpg", "img/img13.jpg", "img/img14.jpg", "img/img15.jpg", "img/img16.jpg", "img/img17.jpg"];
const qiymetler = ["12 ₼", "14 ₼", "11 ₼", "16 ₼", "18 ₼", "8 ₼", "10 ₼", "12 ₼", "15 ₼", "13 ₼", "14 ₼", "17 ₼", "22 ₼", "11 ₼", "15 ₼", "25 ₼", "13 ₼", "9 ₼"];
let container = document.getElementById('container')
let kat = document.getElementById('kat')


for (let i = 0; i < kitablar.length; i++) {
    const element = qiymetler[i];
    kat.innerHTML += `<li class="px-4 py-2 bg-gray-100 hover:bg-blue-500 hover:text-white rounded-lg cursor-pointer transition-all duration-300">${nesrTarixleri[i]}</li>`
    container.innerHTML += `


 <div
            class="bg-white border border-gray-200 shadow-md w-full max-w-sm rounded-lg overflow-hidden mx-auto mt-4">
            <div class="aspect-[3/2]">
                <img src="${sekiller[i]}" class="w-full h-full object-cover" alt="Card image" />
            </div>

            <div class="p-6">
                <h3 class="text-slate-900 text-xl font-semibold">${kitablar[i]}</h3>
                <p class="mt-3 text-sm text-red-400 leading-relaxed">${nesrTarixleri[i]}</p>
                <p class="mt-3 text-sm text-black leading-relaxed">${yazarlar[i]}</p>
                <button type="button"  
                    class="mt-6 px-6 py-2.5 rounded-lg text-white text-sm font-medium tracking-wider border-none outline-none bg-blue-600 hover:bg-blue-700 active:bg-blue-600 cursor-pointer">${qiymetler[i]}</button>
            </div>
        </div>

    `

}



