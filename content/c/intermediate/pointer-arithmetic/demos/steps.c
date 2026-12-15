#include <stdio.h>

int main(void) {
    char letters[3] = {'N', 'o', 'r'};
    int amounts[3] = {120, 40, 300};
    double rates[3] = {1.5, 0.25, 9.0};

    char *c = letters;
    int *p = amounts;
    double *d = rates;

    printf("char:   %p %p %p\n", (void *)c, (void *)(c + 1), (void *)(c + 2));
    printf("int:    %p %p %p\n", (void *)p, (void *)(p + 1), (void *)(p + 2));
    printf("double: %p %p %p\n", (void *)d, (void *)(d + 1), (void *)(d + 2));
    printf("%c %d %.2f\n", *(c + 1), *(p + 1), *(d + 1));
    return 0;
}
