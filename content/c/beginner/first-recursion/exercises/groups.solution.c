#include <stdio.h>

void show_grouped(int n) {
    if (n < 1000) {
        printf("%d", n);
        return;
    }
    show_grouped(n / 1000);
    printf(" %03d", n % 1000);
}

int main(void) {
    int n = 0;
    scanf("%d", &n);
    show_grouped(n);
    printf("\n");
    return 0;
}
