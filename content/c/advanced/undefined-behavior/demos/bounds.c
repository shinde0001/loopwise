#include <stdio.h>

int main(void) {
    int fees[5] = {10, 20, 30, 40, 50};
    int total = 0;
    for (int i = 0; i <= 5; i++) {
        total += fees[i];
    }
    printf("%d\n", total);
    return 0;
}
