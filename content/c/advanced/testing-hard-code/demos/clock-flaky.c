#include <stdio.h>
#include <time.h>

/* Month 0 is January 2026. */
int real_now(void) {
    time_t t = time(NULL);
    struct tm *local = localtime(&t);
    return (local->tm_year - 126) * 12 + local->tm_mon;
}

int card_valid(int last_month) {
    return real_now() <= last_month;
}

int main(void) {
    printf("A card that ends in December 2026 is %s\n", card_valid(11) ? "valid" : "expired");
    return 0;
}
