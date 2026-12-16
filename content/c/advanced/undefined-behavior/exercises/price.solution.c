#include <limits.h>
#include <stdio.h>

int main(void) {
    int quantity;
    int price;
    if (scanf("%d %d", &quantity, &price) != 2) {
        return 1;
    }
    long long total = (long long)quantity * price;
    if (total > INT_MAX || total < INT_MIN) {
        printf("too large\n");
    } else {
        printf("%d\n", (int)total);
    }
    return 0;
}
