#include <stdio.h>

void show_grouped(int n) {
    printf("%d", n);
}

int main(void) {
    int n = 0;
    scanf("%d", &n);
    show_grouped(n);
    printf("\n");
    return 0;
}
