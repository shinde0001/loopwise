#include <stdio.h>

int main(void) {
    int amount = 0;
    char name[20] = "";

    scanf("%d", &amount);
    fgets(name, sizeof name, stdin);
    printf("%d for [%s]\n", amount, name);
    return 0;
}
