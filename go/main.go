// Practice 15 in Go: the same product logic as in js/main.js,
// the results are printed to the terminal.
//
// Run: cd go && go run .
package main

import "fmt"

// Product of the shop: strings, numbers and booleans in one struct (object).
type Product struct {
	ID              int     // number
	Title           string  // string
	Category        string  // string
	Price           int     // number, rubles
	DiscountPercent int     // number, percent
	Rating          float64 // number with a fraction
	IsAvailable     bool    // boolean
	IsNew           bool    // boolean
}

// formatPrice adds spaces between thousands: 2500 -> "2 500 руб."
func formatPrice(price int) string {
	digits := fmt.Sprint(price)
	result := ""

	for i, digit := range digits {
		// A space before every group of three digits from the right
		if i > 0 && (len(digits)-i)%3 == 0 {
			result += " "
		}
		result += string(digit)
	}

	return result + " руб."
}

// calculateDiscount returns the discount in rubles.
func calculateDiscount(price, discountPercent int) int {
	return price * discountPercent / 100
}

// calculateFinalPrice returns the price after the discount.
func calculateFinalPrice(price, discountPercent int) int {
	return price - calculateDiscount(price, discountPercent)
}

// getProductStatus returns the status text for the product card.
func getProductStatus(product Product) string {
	if !product.IsAvailable {
		return "Нет в наличии"
	}

	if product.DiscountPercent > 0 {
		return fmt.Sprintf("В наличии, скидка %d%%", product.DiscountPercent)
	}

	return "В наличии"
}

// createProductSummary returns a short description in one line.
func createProductSummary(product Product) string {
	finalPrice := calculateFinalPrice(product.Price, product.DiscountPercent)
	status := getProductStatus(product)

	return fmt.Sprintf("%s, %s Статус: %s.", product.Title, formatPrice(finalPrice), status)
}

func main() {
	product := Product{
		ID:              3,
		Title:           "Bluetooth-колонка Mini Sound",
		Category:        "Электроника",
		Price:           2500,
		DiscountPercent: 20,
		Rating:          4.8,
		IsAvailable:     true,
		IsNew:           false,
	}

	fmt.Println("=== Товар и типы данных ===")
	fmt.Printf("%+v\n", product)
	fmt.Printf("Title: %T, Price: %T, Rating: %T, IsAvailable: %T, product: %T\n",
		product.Title, product.Price, product.Rating, product.IsAvailable, product)

	fmt.Println()
	fmt.Println("=== Функции ===")
	fmt.Println("Цена:", formatPrice(product.Price))
	fmt.Println("Скидка:", formatPrice(calculateDiscount(product.Price, product.DiscountPercent)))
	fmt.Println("Цена со скидкой:", formatPrice(calculateFinalPrice(product.Price, product.DiscountPercent)))
	fmt.Println("Статус:", getProductStatus(product))
	fmt.Println(createProductSummary(product))

	fmt.Println()
	fmt.Println("=== Арифметические операторы: + - * / % ===")
	count := 2
	deliveryPrice := 300
	finalPrice := calculateFinalPrice(product.Price, product.DiscountPercent)
	goodsSum := finalPrice * count       // *
	orderSum := goodsSum + deliveryPrice // +
	saving := product.Price - finalPrice // -
	monthlyPayment := orderSum / 4       // /
	remainder := count % 2               // %
	fmt.Println("Товары, 2 шт.:", formatPrice(goodsSum))
	fmt.Println("Заказ с доставкой:", formatPrice(orderSum))
	fmt.Println("Экономия на одной колонке:", formatPrice(saving))
	fmt.Println("Платёж в рассрочку на 4 месяца:", formatPrice(monthlyPayment))
	fmt.Println("Остаток от деления 2 % 2:", remainder)

	fmt.Println()
	fmt.Println("=== Операторы сравнения: > < >= <= == != ===")
	fmt.Println("Дороже 2000 руб.?", product.Price > 2000)
	fmt.Println("Товары дешевле 5000 руб.?", goodsSum < 5000)
	fmt.Println("Рейтинг не ниже 4.5?", product.Rating >= 4.5)
	fmt.Println("Не больше 10 штук?", count <= 10)
	fmt.Println("Чётное количество?", remainder == 0)
	fmt.Println("Есть скидка?", product.DiscountPercent != 0)

	fmt.Println()
	fmt.Println("=== Логические операторы: && || ! ===")
	canOrder := product.IsAvailable && count <= 10
	hasBenefit := product.DiscountPercent > 0 || goodsSum >= 5000
	isOldModel := !product.IsNew
	fmt.Println("Можно заказать?", canOrder)
	fmt.Println("Есть скидка или бесплатная доставка?", hasBenefit)
	fmt.Println("Не новинка?", isOldModel)

	fmt.Println()
	fmt.Println("=== Статусы других товаров ===")
	kettle := Product{ID: 5, Title: "Электрический чайник Steel 1,7 л", Price: 3000, IsAvailable: false}
	mouse := Product{ID: 2, Title: "Беспроводная мышь Silent M2", Price: 1500, IsAvailable: true, IsNew: true}
	fmt.Println(createProductSummary(kettle))
	fmt.Println(createProductSummary(mouse))
}
