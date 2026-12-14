#include <stdio.h>

int main(void) {
    int counted = 0;
    int expected = 0;
    scanf("%d %d", &counted, &expected);

    int difference = counted - expected;
    char sign = '+';

    printf("%d %c\n", difference, sign);
    return 0;
}
