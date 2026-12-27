#include <stdio.h>

int main(void) {
    char place[16];
    int label;
    int number = 0;
    while (scanf("%*s %*d %d %15s", &label, place) == 2) {
        number++;
        printf("%d %d %s\n", number, label, place);
    }
    printf("%d slips\n", number);
    return 0;
}
