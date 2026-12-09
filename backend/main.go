// Sample backend for the study shop.
// It serves the site and prints to the console what the user clicks.
//
// Run:  cd backend && go run .
// Open: http://localhost:8080
package main

import (
	"encoding/json"
	"log"
	"net/http"
	"strings"
)

// Click on a button, for example "Заказать" on a product card.
type Click struct {
	Button  string `json:"button"`
	Product string `json:"product"`
}

// PromoRequest is a promo code typed in the order form.
type PromoRequest struct {
	Code string `json:"code"`
}

// Order is a sent order form.
type Order struct {
	Name     string `json:"name"`
	Email    string `json:"email"`
	Product  string `json:"product"`
	Quantity int    `json:"quantity"`
}

// Answer is what the server sends back to the browser.
type Answer struct {
	OK      bool   `json:"ok"`
	Message string `json:"message"`
}

// readJSON reads the request body into v.
func readJSON(w http.ResponseWriter, r *http.Request, v any) bool {
	if err := json.NewDecoder(r.Body).Decode(v); err != nil {
		http.Error(w, "bad JSON", http.StatusBadRequest)
		return false
	}
	return true
}

// sendJSON sends the answer to the browser.
func sendJSON(w http.ResponseWriter, answer Answer) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	json.NewEncoder(w).Encode(answer)
}

// handleClick prints a click on the "Заказать" button.
func handleClick(w http.ResponseWriter, r *http.Request) {
	var click Click
	if !readJSON(w, r, &click) {
		return
	}

	log.Printf("[КЛИК] кнопка «%s», товар: %s", click.Button, click.Product)
	sendJSON(w, Answer{OK: true, Message: "Клик записан на сервере"})
}

// checkPromo returns the discount in percent for a promo code.
func checkPromo(code string) int {
	if code == "SHOP10" {
		return 10
	}
	return 0
}

// handlePromo checks the promo code and prints the result.
func handlePromo(w http.ResponseWriter, r *http.Request) {
	var request PromoRequest
	if !readJSON(w, r, &request) {
		return
	}

	code := strings.ToUpper(strings.TrimSpace(request.Code))
	discount := checkPromo(code)

	if discount > 0 {
		log.Printf("[ПРОМОКОД] %q — верный, скидка %d%%", code, discount)
		sendJSON(w, Answer{OK: true, Message: "Промокод верный"})
		return
	}

	log.Printf("[ПРОМОКОД] %q — неверный", code)
	sendJSON(w, Answer{OK: false, Message: "Такого промокода нет"})
}

// handleOrder prints a new order.
func handleOrder(w http.ResponseWriter, r *http.Request) {
	var order Order
	if !readJSON(w, r, &order) {
		return
	}

	if order.Quantity < 1 {
		order.Quantity = 1
	}

	log.Printf("[ЗАЯВКА] %s (%s): «%s» × %d", order.Name, order.Email, order.Product, order.Quantity)
	sendJSON(w, Answer{OK: true, Message: "Заявка принята сервером"})
}

// siteFiles serves the HTML, CSS, JS and images from the project folder.
// Hidden files and folders (.git, .gitignore) are not served.
func siteFiles() http.Handler {
	files := http.FileServer(http.Dir(".."))

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.Contains(r.URL.Path, "/.") {
			http.NotFound(w, r)
			return
		}
		files.ServeHTTP(w, r)
	})
}

func main() {
	http.HandleFunc("POST /api/click", handleClick)
	http.HandleFunc("POST /api/promo", handlePromo)
	http.HandleFunc("POST /api/order", handleOrder)
	http.Handle("/", siteFiles())

	log.Println("Сервер запущен: http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
