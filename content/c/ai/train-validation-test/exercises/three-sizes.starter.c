#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) {
        return 1;
    }
    int train = 0, validation = 0, test = 0;

    printf("train %d, validation %d, test %d\n", train, validation, test);
    return 0;
}
