#include <stdio.h>

int main(void) {
    int counts[5] = {0};
    int key = 0;

    while (scanf("%d", &key) == 1) {
        if (key >= 1 && key <= 5) {
            counts[key - 1]++;
        }
    }

    for (int i = 0; i < 5; i++) {
        printf("Key %d: %d\n", i + 1, counts[i]);
    }
    return 0;
}
