#include <stdio.h>

int main(void) {
    int wanted = 0;
    int in_box = 0;
    scanf("%d %d", &wanted, &in_box);

    int paid = wanted <= in_box ? wanted : in_box;
    int missing = wanted - paid;

    printf("Paid: %d\n", paid);
    printf("Missing: %d\n", missing);
    return 0;
}
