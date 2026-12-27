#include <stdio.h>

int main(void) {
    int n;
    int parts;
    scanf("%d %d", &n, &parts);
    for (int part = 0; part < parts; part++) {
        printf("Test %d:", part);
        for (int i = 0; i < n; i++) {
            if (i % parts == part) {
                printf(" %d", i);
            }
        }
        printf("\n");
    }
    return 0;
}
