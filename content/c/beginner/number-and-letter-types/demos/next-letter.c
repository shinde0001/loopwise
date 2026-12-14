#include <stdio.h>

int main(void) {
    char branch = 'A';

    printf("%c is number %d\n", branch, branch);
    branch = branch + 1;
    printf("%c is number %d\n", branch, branch);
    return 0;
}
