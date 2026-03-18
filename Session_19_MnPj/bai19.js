let products = [
  {
    id: 1,
    name: "Tai nghe Bluetooth TWS",
    price: 320000,
    image:
      "https://picsum.photos/seed/mp19-tws/1200/800",
    description: "Chống ồn nhẹ, pin 20h, kết nối ổn định.",
  },
  {
    id: 2,
    name: "Bàn phím cơ 87 phím",
    price: 790000,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=60",
    description: "Switch blue, led trắng, gõ sướng tay.",
  },
  {
    id: 3,
    name: "Chuột không dây công thái học",
    price: 450000,
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=60",
    description: "Thiết kế ergonomic, sạc USB-C.",
  },
  {
    id: 4,
    name: "USB 64GB",
    price: 120000,
    image:
      "https://picsum.photos/seed/mp19-usb/1200/800",
    description: "Nhỏ gọn, tốc độ đọc/ghi ổn định.",
  },
  {
    id: 5,
    name: "Đế tản nhiệt laptop",
    price: 210000,
    image:
      "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=1200&q=60",
    description: "2 quạt gió, đỡ mỏi cổ tay.",
  },
  {
    id: 6,
    name: "Cáp sạc Type-C 1m",
    price: 80000,
    image:
      "https://picsum.photos/seed/mp19-cable/1200/800",
    description: "Bọc dù, hỗ trợ sạc nhanh.",
  },
];

let cart = [];

//xu ly danh sasch
let productList = document.getElementById("products-grid"); //Hien thi danh sach
let productCountBadge = document.getElementById("product-count-badge");//so san pham
let productEmpty = document.getElementById("products-empty");//xu ly danh sach trong

let btnClearAll = document.getElementById("clear-cart-btn");//nut clear ca gio hang

//tong du lieu o gio hang
let cartLinesBadge = document.getElementById("cart-lines-badge");//so dong
let cartQtyBadge = document.getElementById("cart-qty-badge");//so mon

let cartBody = document.getElementById("cart-tbody");//phan than gio hang

//xu ly du lieu thong ke o cart
let statLines = document.getElementById("stat-lines");
let statQty = document.getElementById("stat-qty");
let statTotalPrice = document.getElementById("stat-total");




function formatVND(amount) {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat("vi-VN").format(safe) + " VNĐ";
}
//render
const renderProductsGrid = () => {
    let html = "";
    if(products.length === 0){
        productList.innerHTML = "";
        if(productEmpty){
            productEmpty.style.display = "block";
        }
        return;
    }else{
        if(productEmpty){
            productEmpty.style.display = "none";
        }

        products.forEach((p) => {
            html += `
                <article class="card" data-product-id="${p.id}">

                    <div class="card-img">
                        <img src="${p.image}" alt="${p.name}">
                    </div>

                    <div class="card-body">
                        <h3 class="card-title">${p.name}</h3>

                        <div class="card-footer">
                            <div class="price">${formatVND(p.price)}</div>

                            <button 
                                class="btn btn-primary" 
                                data-action="add-to-cart" 
                                data-product-id="${p.id}">
                                Thêm vào giỏ
                            </button>
                        </div>
                    </div>

                </article>
            `;
        });

        // Gán HTML vào DOM để hiển thị
        productList.innerHTML = html;     
    }
       
    
}
renderProductsGrid();

//xu ly so lieu ơ danh sách
let totalProduct = () => {
    productCountBadge.textContent = products.length + ` sản phẩm`;
}
totalProduct();

let cartEmpty = document.getElementById("cart-empty");
//render gio hang
let renderCart = () => {
    if(cart.length === 0){
        cartBody.innerHTML = "";
        cartEmpty.style.display = "block";
        return;
    }else{
        let cartHtml = "";
        cartEmpty.style.display = "none";
        cart.forEach((p) => {
            let lineTotal = p.price * p.quantity; //xu ly tong tien cua loai san pham
            cartHtml += `<tr data-product-id="${p.id}">
            <td>${p.name}</td>
            <td class="right">${formatVND(p.price)}</td>
            <td class="center">
                <div class="qty-controls">
                <button class="btn btn-icon btn-ghost" data-action="dec" data-product-id="${p.id}" aria-label="Giảm">-</button>
                <span class="qty">${p.quantity}</span>
                <button class="btn btn-icon btn-ghost" data-action="inc" data-product-id="${p.id}" aria-label="Tăng">+</button>
                </div>
            </td>
            <td class="right">${formatVND(lineTotal)}</td>
            <td class="center">
                <button class="btn btn-ghost" data-action="remove" data-product-id="${p.id}">
                Xóa
                </button>
            </td>
            </tr>`;
        });
        cartBody.innerHTML = cartHtml;    
    }
    
}
renderCart();

//xu ly nut + / - so luong san pham o trong gio hang
cartBody.addEventListener("click", (e) => {
    let button = e.target.closest("button");
    if(!button) return;

    let id = +button.dataset.productId;
    let action = button.dataset.action;
    let item = cart.find(p => p.id === id);

    if(action === "dec"){
        if(item){
            item.quantity--;
            if(item.quantity<1){
                //gan lai gio hang: loc ra nhung san pham khong trung voi ID san pham vua xoa het do
                cart = cart.filter(p => p.id !== id); 
            }
        }  

    }else if(action === "inc"){
        if(item){
            item.quantity++;
        }
    }

    renderCart();
    dataCart();
    dataStat();
});

//Xu ly nut them vao gio hang
productList.addEventListener("click" , (e) => {
    let button = e.target.closest("button");
    
    if(!button) return;

    let action = button.dataset.action;
    if(action === "add-to-cart"){
        let id = +button.dataset.productId;
        addToCart(id);
    }
});



//them vao gio hang
let addToCart = (id) => {
    let product = products.find(p => p.id === id);

    if(!product) return;

    //kiem tra xem no co trong gio hang chua
    let element = cart.find(e => e.id === id);

    if(element){
        element.quantity += 1;
    }else{
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
        });
    }
    renderCart();
    dataCart();
    dataStat();
}

//xu ly so lieu cart
const dataCart = () => {
    cartLinesBadge.textContent = cart.length + ` dòng`;

    cartQtyBadge.textContent = cart.reduce((acc, cur) =>{
        return acc + cur.quantity;
    }, 0) + ` món`;
}
dataCart();

//Xu ly tong so lieu dong, so luong, gia tien
let dataStat = () => {
    statLines.textContent = cart.length;

    statQty.textContent = cart.reduce((acc, cur) => {
        return acc + cur.quantity;
    }, 0);

    let total = cart.reduce((acc, cur) => {
        return acc + (cur.price * cur.quantity);
    }, 0);
    statTotalPrice.textContent = formatVND(total);
}
dataStat();
//mang clear
btnClearAll.addEventListener("click", () => {
    let check = confirm("Ban co chac chan muon XOA TAT CA du lieu trong gio hang?");
    if(check){
        cart = [];
        localStorage.setItem("cart", JSON.stringify(cart));
        
        //goi lai ham cart()
        renderCart();
        dataStat();
        dataCart();
    }
});

//Xoa tung san pham trong Cart
//Xu ly nut Xoa o gio hang
cartBody.addEventListener("click", (e) => {
    let button = e.target.closest("button");

    if(!button) return;

    let action = button.dataset.action;
    if(action === "remove"){
        let id = +button.dataset.productId;
        deleteBtn(id);
        dataCart();
    }
});

//Xoa san pham trong gio hang
let deleteBtn = (id) => {
    let findIndex = cart.findIndex(p => p.id === id);
    if(findIndex === -1){
        return;
    }

    let product = cart[findIndex];

    let check = confirm(`Ban co chac chan muon xoa ${product.name}`);

    if(check){
        cart.splice(findIndex, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
        dataStat();
    }
}

