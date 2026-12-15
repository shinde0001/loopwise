#include <stdio.h>

int main(void) {
    int customers[10] = {0};
    int hours[6] = {8, 9, 9, 17, 12, 18};
    for (int i = 0; i < 6; i++) {
        int slot = hours[i] - 8;
        customers[slot] = customers[slot] + 1;
    }
    for (int h = 0; h < 10; h++) {
        printf("%d:00 %d\n", h + 8, customers[h]);
    }
    return 0;
}
