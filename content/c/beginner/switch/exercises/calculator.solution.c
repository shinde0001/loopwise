#include <stdio.h>

int main(void) {
    int a = 0;
    int b = 0;
    char sign = ' ';
    scanf("%d %c %d", &a, &sign, &b);

    switch (sign) {
        case '+':
            printf("%d\n", a + b);
            break;
        case '-':
            printf("%d\n", a - b);
            break;
        case '*':
            printf("%d\n", a * b);
            break;
        case '/':
            if (b != 0) {
                printf("%d\n", a / b);
            } else {
                printf("Not possible\n");
            }
            break;
        default:
            printf("Unknown sign\n");
    }
    return 0;
}
