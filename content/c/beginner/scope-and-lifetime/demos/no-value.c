#include <stdio.h>

int count_up(void) {
    int count;
    count = count + 1;
    return count;
}

int main(void) {
    printf("%d\n", count_up());
    printf("%d\n", count_up());
    return 0;
}
