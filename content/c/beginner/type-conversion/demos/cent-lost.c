#include <stdio.h>

int main(void) {
    double amount = 19.99;
    int cents = (int)(amount * 100);

    printf("%d\n", cents);
    printf("%.13f\n", amount * 100);
    return 0;
}
