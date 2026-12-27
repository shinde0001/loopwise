#include <stdio.h>

int main(void) {
    int sizes[4] = {5, 10, 100, 1000};
    for (int i = 0; i < 4; i++) {
        printf("%4d test pictures: one more mistake costs %.1f points\n", sizes[i], 100.0f / sizes[i]);
    }
    return 0;
}
