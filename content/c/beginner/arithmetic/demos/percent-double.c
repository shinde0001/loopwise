#include <stdio.h>

int main(void) {
    double amount = 280.5;
    double rest = amount % 50;

    printf("%.2f\n", rest);
    return 0;
}
