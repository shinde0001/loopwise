#include <stdio.h>

int main(void) {
    int machine = 0;
    double amount = 0.0;
    double rate = 0.0;

    printf("Which machine are you at?\n");
    scanf("%d", &machine);
    printf("How much do you want to change, and at which rate?\n");
    scanf("%lf %lf", &amount, &rate);
    printf("Machine %03d pays %.2f\n", machine, amount * rate);
    return 0;
}
