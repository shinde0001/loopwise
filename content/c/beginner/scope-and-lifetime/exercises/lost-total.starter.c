#include <stdio.h>

int i;

void show_stars(int count) {
    for (i = 1; i <= count; i++) {
        printf("*");
    }
    printf("\n");
}

int main(void) {
    int days = 0;
    int total = 0;
    scanf("%d", &days);

    for (i = 1; i <= days; i++) {
        int customers = 0;
        int total = 0;
        scanf("%d", &customers);
        show_stars(customers);
        total = total + customers;
    }

    printf("Total: %d\n", total);
    return 0;
}
