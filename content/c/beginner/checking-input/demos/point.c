#include <stdio.h>

int main(void) {
    int amount = 0;
    int account = 0;
    int result = 0;

    result = scanf("%d", &amount);
    printf("First result: %d\n", result);
    result = scanf("%d", &account);
    printf("Second result: %d\n", result);
    return 0;
}
