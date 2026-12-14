#include <stdio.h>

int main(void) {
    int days;
    scanf("%d", &days);

    int total = 0;
    for (int day = 1; day <= days; day++) {
        int litres;
        scanf("%d", &litres);
        total = total + litres;
    }
    printf("Total: %d\n", total);

    return 0;
}
