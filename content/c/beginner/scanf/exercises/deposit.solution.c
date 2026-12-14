#include <stdio.h>

int main(void) {
    double balance = 0.0;
    double deposit = 0.0;

    scanf("%lf", &balance);
    scanf("%lf", &deposit);
    printf("New balance: %.2f\n", balance + deposit);
    return 0;
}
