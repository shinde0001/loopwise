#include <stdio.h>

int main(void) {
    // This should print the sum of the even numbers
    // from 2 to 10, which is 30.
    int sum = 0;

    for (int i = 2; i < 10; i++) {
        if (i % 2 == 0) {
            sum = i;
        }
    }

    printf("Sum: %d\n", sum);
    return 0;
}
