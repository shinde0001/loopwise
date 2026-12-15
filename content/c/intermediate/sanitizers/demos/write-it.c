#include <stdio.h>

int main(void) {
    int customers[11] = {0};
    int hours[6] = {8, 9, 9, 17, 12, 18};
    for (int i = 0; i < 6; i++) {
        int slot = hours[i] - 8;
        customers[slot] = customers[slot] + 1;
    }
    int busiest = 0;
    for (int h = 1; h < 11; h++) {
        if (customers[h] > customers[busiest]) {
            busiest = h;
        }
    }
    printf("Busiest hour: %d:00 with %d\n", busiest + 8, customers[busiest]);
    return 0;
}
