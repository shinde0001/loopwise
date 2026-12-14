#include <stdio.h>

int main(void) {
    for (int row = 1; row <= 5; row++) {
        for (int n = 1; n <= row; n++) {
            printf("#");
        }
        printf("\n");
    }
    return 0;
}
