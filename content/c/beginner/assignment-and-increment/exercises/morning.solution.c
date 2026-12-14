#include <stdio.h>

int main(void) {
    int box = 0;
    int customers = 0;
    int notes = 0;

    scanf("%d", &box);

    scanf("%d", &notes);
    box -= notes;
    customers++;

    scanf("%d", &notes);
    box -= notes;
    customers++;

    printf("Notes: %d\n", box);
    printf("Customers: %d\n", customers);
    return 0;
}
