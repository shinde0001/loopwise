#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int looks = 0;
    while (n > 0) {
        n = n / 2;
        looks++;
    }
    printf("Looks: %d\n", looks);
    return 0;
}
