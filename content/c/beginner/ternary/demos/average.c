#include <stdio.h>

int main(void) {
    int total = 600;
    int visits = 0;
    int average = visits != 0 ? total / visits : 0;
    printf("%d\n", average);
    visits = 4;
    average = visits != 0 ? total / visits : 0;
    printf("%d\n", average);
    return 0;
}
