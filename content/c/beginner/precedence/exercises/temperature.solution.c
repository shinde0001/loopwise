#include <stdio.h>

int main(void) {
    double fahrenheit = 0.0;

    scanf("%lf", &fahrenheit);
    double celsius = (fahrenheit - 32) * 5 / 9;

    printf("%.1f degrees Celsius\n", celsius);
    return 0;
}
