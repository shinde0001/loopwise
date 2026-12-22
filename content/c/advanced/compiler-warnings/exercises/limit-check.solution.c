#include <stdio.h>

int main(void) {
    int amount = 0;
    int limit = 0;
    if (scanf("%d %d", &amount, &limit) != 2) {
        return 1;
    }
    if (amount == limit) {
        printf("at the limit\n");
    } else if (amount > limit) {
        printf("over the limit\n");
    } else {
        printf("under the limit\n");
    }
    return 0;
}
