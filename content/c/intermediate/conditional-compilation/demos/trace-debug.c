#include <stdio.h>

int main(void) {
    int total = 0;
    for (int i = 1; i <= 3; i++) {
#ifdef DEBUG
        printf("adding %d\n", i * 50);
#endif
        total = total + i * 50;
    }
    printf("Total: %d\n", total);
    return 0;
}
