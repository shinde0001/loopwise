#include <stdio.h>

int main(void) {
    int a = 0;
    int b = 0;
    int c = 0;
    scanf("%d %d %d", &a, &b, &c);

    int box = 1;
    int most = a;
    // Is there a box with more notes? Then change box and most.

    printf("Box %d with %d notes\n", box, most);
    return 0;
}
