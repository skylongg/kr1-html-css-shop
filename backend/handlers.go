// Package backend contains sample functions of the shop backend on Go.
//
// It is not a working server. When the user clicks a button on the site,
// the browser console shows which of these functions the backend would call,
// its code and the result (see logBackend in js/main.js).
package backend

import (
	"fmt"
	"strings"
)

// Order is the order form sent by the user.
type Order struct {
	Name     string
	Email    string
	Product  string
	Quantity int
}

// HandleClick is called when the user clicks "Заказать" on a product card.
func HandleClick(product string) string {
	return fmt.Sprintf("Открыта форма заказа: %s", product)
}

// CheckPromo returns the discount in percent for a promo code.
func CheckPromo(code string) int {
	code = strings.ToUpper(strings.TrimSpace(code))

	if code == "SHOP10" {
		return 10
	}
	return 0
}

// HandleOrder accepts the order and returns a message for the user.
func HandleOrder(order Order) string {
	if order.Quantity < 1 {
		order.Quantity = 1
	}

	return fmt.Sprintf("Заявка принята: %s, «%s» × %d", order.Name, order.Product, order.Quantity)
}
