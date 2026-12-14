#include <stdio.h>

int main(void) {
    int prices[3] = {120, 45, 80};
    int total = 0;

    for (int i = 0; i < 3; i++) {
        total = total + prices[i];
    }

    if (total > 200) {
        total = total - 20;
    }

    printf("Please pay %d\n", total);
    return 0;
}
