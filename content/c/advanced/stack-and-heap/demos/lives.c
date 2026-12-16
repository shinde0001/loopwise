#include <stdio.h>

int next_static(void) {
    static int last = 0;
    last++;
    return last;
}

int next_plain(void) {
    int last = 0;
    last++;
    return last;
}

int main(void) {
    printf("static:");
    for (int i = 0; i < 3; i++) {
        printf(" %d", next_static());
    }
    printf("\nplain:");
    for (int i = 0; i < 3; i++) {
        printf(" %d", next_plain());
    }
    printf("\n");
    return 0;
}
