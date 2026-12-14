#include <stdio.h>

void show_stars(int count) {
    for (int i = 1; i <= count; i++) {
        printf("*");
    }
    printf("\n");
}

int main(void) {
    int days = 0;
    int total = 0;
    scanf("%d", &days);

    for (int i = 1; i <= days; i++) {
        int customers = 0;
        scanf("%d", &customers);
        show_stars(customers);
        total = total + customers;
    }

    printf("Total: %d\n", total);
    return 0;
}
