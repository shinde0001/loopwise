#include <stdio.h>

int main(void) {
    const int labels[10] = {0, 0, 0, 1, 1, 1, 7, 7, 7, 7};
    const char *names[3] = {"train", "validation", "test"};
    const int from[4] = {0, 6, 8, 10};
    for (int part = 0; part < 3; part++) {
        printf("%-10s:", names[part]);
        for (int i = from[part]; i < from[part + 1]; i++) {
            printf(" %d", labels[i]);
        }
        printf("\n");
    }
    return 0;
}
