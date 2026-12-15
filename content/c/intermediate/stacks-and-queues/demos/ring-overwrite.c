#include <stdio.h>

#define CAP 3

int main(void) {
    int cells[CAP] = {0};
    int head = 0;
    int size = 0;
    for (int t = 101; t <= 104; t++) {
        cells[(head + size) % CAP] = t;
        size++;
    }
    printf("size says %d\n", size);
    for (int i = 0; i < CAP; i++) {
        printf("serving %d\n", cells[(head + i) % CAP]);
    }
    return 0;
}
