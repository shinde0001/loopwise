#include <stdio.h>

int main(void) {
    char answer = 'y';

    printf("y pressed:     %d\n", answer == 'y');
    printf("Y pressed:     %d\n", answer == 'Y');
    printf("b before c:    %d\n", 'b' < 'c');
    printf("a before Z:    %d\n", 'a' < 'Z');
    printf("'7' equals 7:  %d\n", '7' == 7);
    return 0;
}
