#include <ctype.h>
#include <stdio.h>

int main(void) {
    char number[20] = "";
    int sum = 0;

    scanf("%19s", number);
    // Add the value of every digit to sum. Skip all other signs.

    printf("Sum: %d\n", sum);
    return 0;
}
