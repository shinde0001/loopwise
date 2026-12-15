#include <stdio.h>

int main(void) {
    int number = 13;
    char digits[8] = {0};
    int count = 0;
    while (number > 0) {
        digits[count] = '0' + number % 2;
        number = number / 2;
        count++;
    }
    for (int i = count - 1; i >= 0; i--) {
        printf("%c", digits[i]);
    }
    printf("\n");
    return 0;
}
