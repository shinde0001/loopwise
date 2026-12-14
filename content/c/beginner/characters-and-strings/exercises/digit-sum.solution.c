#include <ctype.h>
#include <stdio.h>

int main(void) {
    char number[20] = "";
    int sum = 0;

    scanf("%19s", number);
    for (int i = 0; number[i] != '\0'; i++) {
        if (isdigit((unsigned char)number[i])) {
            sum += number[i] - '0';
        }
    }
    printf("Sum: %d\n", sum);
    return 0;
}
