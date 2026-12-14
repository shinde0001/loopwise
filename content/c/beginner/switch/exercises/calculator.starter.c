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
    }
    return 0;
}
