#include <stdio.h>

int main(void) {
    int key = 2;

    switch (key) {
        case 1:
            printf("Show balance\n");
        case 2:
            printf("Take money\n");
        case 3:
            printf("Print receipt\n");
        default:
            printf("Unknown key\n");
    }
    return 0;
}
