#include <stdio.h>

double with_tax(double price);
void show_price(double price);

int main(void) {
    double price = 0;
    scanf("%lf", &price);
    show_price(with_tax(price));
    return 0;
}

double with_tax(double price) {
    return price * 1.2;
}

void show_price(double price) {
    printf("Price: %.2f\n", price);
}
