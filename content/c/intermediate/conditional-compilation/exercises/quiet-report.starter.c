#include <stdio.h>

int main(void) {
    int n = 0;
    int total = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int amount = 0;
        scanf("%d", &amount);
        printf("here: amount %d is %d\n", i, amount);
        total = total + amount;
    }
    printf("here: loop is over\n");
    printf("Total: %d\n", total);
    return 0;
}
