#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) {
        return 1;
    }
    int train = n * 60 / 100;
    int validation = n * 20 / 100;
    int test = n - train - validation;

    printf("train %d, validation %d, test %d\n", train, validation, test);
    return 0;
}
