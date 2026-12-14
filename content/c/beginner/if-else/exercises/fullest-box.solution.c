#include <stdio.h>

int main(void) {
    int a = 0;
    int b = 0;
    int c = 0;
    scanf("%d %d %d", &a, &b, &c);

    int box = 1;
    int most = a;
    if (b > most) {
        box = 2;
        most = b;
    }
    if (c > most) {
        box = 3;
        most = c;
    }

    printf("Box %d with %d notes\n", box, most);
    return 0;
}
