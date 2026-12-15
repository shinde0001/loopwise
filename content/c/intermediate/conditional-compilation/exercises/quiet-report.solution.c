#include <stdio.h>

int main(void) {
    int n = 0;
    int total = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int amount = 0;
        scanf("%d", &amount);
#ifdef DEBUG
        printf("here: amount %d is %d\n", i, amount);
#endif
        total = total + amount;
    }
#ifdef DEBUG
    printf("here: loop is over\n");
#endif
    printf("Total: %d\n", total);
    return 0;
}
