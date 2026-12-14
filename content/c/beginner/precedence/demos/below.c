#include <stdio.h>

int main(void) {
    int cents = 12000;
    int people = 3;

    printf("%d\n", cents / 2 * people);
    printf("%d\n", cents / (2 * people));
    return 0;
}
