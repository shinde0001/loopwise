#include <stdio.h>

int main(void) {
    double amount = 0.0;

    scanf("%lf", &amount);
    int cents = (int)(amount * 100 + 0.5);
    printf("Cents: %d\n", cents);
    return 0;
}
