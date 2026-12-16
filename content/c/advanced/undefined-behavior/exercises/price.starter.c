#include <stdio.h>

int main(void) {
    int quantity;
    int price;
    if (scanf("%d %d", &quantity, &price) != 2) {
        return 1;
    }
    int total = quantity * price;
    printf("%d\n", total);
    return 0;
}
