#include <stdio.h>

int main(void) {
    /* 0 = city, 1 = village. Slips 4 and 5 came without a place. */
    int as_zero[6] = {0, 0, 1, 0, 0, 1};
    int honest[6]  = {0, 0, 1, -1, -1, 1};
    int city_a = 0, city_b = 0, unknown = 0;
    for (int i = 0; i < 6; i++) {
        city_a += as_zero[i] == 0;
        city_b += honest[i] == 0;
        unknown += honest[i] == -1;
    }
    printf("unknown written as 0:  city %d\n", city_a);
    printf("unknown written as -1: city %d, unknown %d\n", city_b, unknown);
    return 0;
}
