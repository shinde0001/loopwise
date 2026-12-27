#include <stdio.h>

int main(void) {
    int first[8]  = {0, 1, 7, 1, 7, 0, 1, 7};
    int second[8] = {0, 1, 7, 7, 7, 0, 1, 1};
    int agree = 0;
    for (int i = 0; i < 8; i++) {
        if (first[i] == second[i]) {
            agree++;
        } else {
            printf("slip %d: %d or %d? look again\n", i + 1, first[i], second[i]);
        }
    }
    printf("the two readers agree on %d of 8\n", agree);
    return 0;
}
