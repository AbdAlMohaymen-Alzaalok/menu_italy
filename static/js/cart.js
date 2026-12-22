
document.addEventListener('DOMContentLoaded', function () {

    const addButton = document.getElementById('add-to-cart');

    if (addButton) {
        addButton.addEventListener('click', function () {

            // بيانات الوجبة
            const id = this.dataset.id;
            const name = this.dataset.name;
            const price = Number(this.dataset.price);

            // الإضافات المحددة فقط
            const selectedOptions = [];

            document.querySelectorAll('.option-checkbox:checked')
                .forEach(option => {

                    const label = document.querySelector(
                        `label[for="${option.id}"]`
                    );

                    selectedOptions.push({
                        id: option.value,
                        name: label.querySelector('.option-name').textContent.trim()
                    });

                });

            // إنشاء مفتاح يميز الوجبة واختياراتها
            const optionIds = selectedOptions
                .map(option => option.id)
                .sort();

            const key = id + '-' + optionIds.join('-');

            // قراءة السلة
            let cart = JSON.parse(
                localStorage.getItem('cart') || '[]'
            );

            // البحث عن الوجبة بنفس الاختيارات
            const existingItem = cart.find(item => item.key === key);

            if (existingItem) {

                existingItem.quantity += 1;

            } else {

                cart.push({
                    key: key,
                    id: id,
                    name: name,
                    price: price,
                    quantity: 1,
                    options: selectedOptions
                });

            }

            // حفظ السلة
            localStorage.setItem('cart', JSON.stringify(cart));

            updateCartCount();

           // Italian success effect
const toast = document.getElementById('cart-toast');

if (toast) {
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Button animation
const button = this;

button.classList.add('added');
button.innerHTML = '<i class="bi bi-check-lg me-2"></i> Added!';

setTimeout(() => {
    button.classList.remove('added');
    button.innerHTML = '<i class="bi bi-bag-plus me-2"></i> Add to Cart';
}, 1500);

        });
    }

    // تحديث عدد المنتجات في السلة
    function updateCartCount() {

        const cart = JSON.parse(
            localStorage.getItem('cart') || '[]'
        );

        const count = cart.reduce(
            (total, item) => total + item.quantity, 0
        );

        const cartCount = document.getElementById('cart-count');

        if (cartCount) {
            cartCount.textContent = count;
        }
    }

    updateCartCount();

});
